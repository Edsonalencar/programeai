/*
  Contrato do lead: o que o formulário coleta, o que é obrigatório e como o dado
  é limpo antes de sair daqui.

  Vive em `lib` e não no componente porque três lugares diferentes precisam da
  mesma verdade: o formulário (que desenha os campos), a Server Action (que
  valida de novo, porque validação de navegador não vale nada contra um POST
  direto) e o cliente do CRM (que monta o corpo da requisição).

  Duas origens, dois conjuntos de campos. O site institucional pergunta o que a
  pessoa precisa; o Agenda Cheia pergunta pela clínica, porque quem chega lá já
  disse qual é o assunto. O que as duas têm em comum é o mínimo que serve pra
  responder: nome e WhatsApp.
*/

import { sanitizarRespostas, type RespostasQuiz } from "@/lib/quiz";

export type OrigemLead = "site" | "agenda-cheia";

export type CampoLead =
  | "nome"
  | "whatsapp"
  | "email"
  | "clinica"
  | "cidade"
  | "mensagem";

export type Lead = {
  origem: OrigemLead;
  nome: string;
  whatsapp: string;
  email: string;
  clinica: string;
  cidade: string;
  mensagem: string;
  /** Página de onde o lead saiu. Derivada da origem no servidor, nunca enviada pelo navegador. */
  pagina: string;
  /**
   * Respostas do quiz de qualificação, quando o lead vem da home. Vazio na
   * origem `agenda-cheia`, que ainda usa formulário.
   */
  qualificacao: RespostasQuiz;
};

export type ErrosLead = Partial<Record<CampoLead, string>>;

/**
 * Estado que a Server Action devolve pro formulário.
 *
 * Mora aqui, e não junto da ação, porque arquivo marcado com `"use server"` só
 * pode exportar função assíncrona: qualquer constante exportada de lá quebra o
 * build. Tipo e valor inicial do formulário são contrato, então ficam com o
 * resto do contrato.
 */
export type EstadoFormulario = {
  status: "inicial" | "erro" | "enviado";
  mensagem: string;
  erros: ErrosLead;
  /**
   * Eco do que a pessoa digitou. O React limpa o formulário depois que a ação
   * roda, então sem devolver os valores um erro de validação apagaria tudo e a
   * pessoa teria que preencher de novo. Aí ela não preenche.
   */
  valores: Record<string, string>;
};

export const ESTADO_INICIAL: EstadoFormulario = {
  status: "inicial",
  mensagem: "",
  erros: {},
  valores: {},
};

/**
 * Campos que cada origem realmente mostra. A Server Action usa essa lista pra
 * ignorar o que não pertence à origem: sem isso, um POST forjado conseguiria
 * gravar "clínica" num lead vindo da home e sujar o dado no CRM.
 */
export const CAMPOS_POR_ORIGEM: Record<OrigemLead, readonly CampoLead[]> = {
  /*
    A home não pergunta mais "o que você precisa" num campo: quem responde isso
    é o quiz, com seis passos que qualificam de verdade. Sobrou aqui só o que o
    último passo coleta, que é o contato.
  */
  site: ["nome", "whatsapp", "email", "mensagem"],
  "agenda-cheia": ["nome", "whatsapp", "clinica", "cidade", "mensagem"],
};

export const PAGINA_POR_ORIGEM: Record<OrigemLead, string> = {
  site: "/",
  "agenda-cheia": "/agenda-cheia",
};

/** Teto de caracteres por campo. Corta abuso antes de a string virar requisição. */
const LIMITES: Record<CampoLead, number> = {
  nome: 120,
  whatsapp: 24,
  email: 160,
  clinica: 120,
  cidade: 80,
  mensagem: 2000,
};

/** Nome do campo-armadilha. Fica escondido no formulário: humano não preenche, robô preenche. */
export const CAMPO_ARMADILHA = "site-url";

function texto(valor: FormDataEntryValue | null, limite: number) {
  return typeof valor === "string" ? valor.trim().slice(0, limite) : "";
}

/**
 * Deixa o telefone só com dígitos e sem o 55 na frente, pro CRM receber sempre
 * no mesmo formato. Quem digita "(84) 99939-8021" e quem digita "+5584999398021"
 * viram o mesmo registro, e não dois contatos duplicados.
 */
export function normalizarWhatsapp(valor: string) {
  const digitos = valor.replace(/\D/g, "");
  if (digitos.length > 11 && digitos.startsWith("55")) return digitos.slice(2);
  return digitos;
}

/** Dez dígitos (fixo) ou onze (celular, que no Brasil sempre começa com 9 depois do DDD). */
function whatsappValido(digitos: string) {
  if (!/^[1-9][0-9]\d{8,9}$/.test(digitos)) return false;
  if (digitos.length === 11 && digitos[2] !== "9") return false;
  return true;
}

function emailValido(valor: string) {
  return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(valor);
}

export type ResultadoValidacao =
  | { ok: true; lead: Lead }
  | { ok: false; erros: ErrosLead };

/**
 * Lê o FormData e devolve ou um lead limpo, ou os erros por campo.
 *
 * Roda no servidor, sobre dados que vieram da rua. O `required` do HTML serve
 * pra avisar a pessoa cedo, não pra garantir nada: quem manda o POST na mão
 * passa por cima dele sem esforço.
 */
export function validarLead(
  formData: FormData,
  origem: OrigemLead,
): ResultadoValidacao {
  const permitidos = new Set(CAMPOS_POR_ORIGEM[origem]);
  const ler = (campo: CampoLead) =>
    permitidos.has(campo) ? texto(formData.get(campo), LIMITES[campo]) : "";

  const nome = ler("nome");
  const whatsapp = normalizarWhatsapp(ler("whatsapp"));
  const email = ler("email");
  const mensagem = ler("mensagem");
  const erros: ErrosLead = {};

  if (nome.length < 2) erros.nome = "Escreva seu nome.";
  if (!whatsapp) erros.whatsapp = "Informe um WhatsApp com DDD.";
  else if (!whatsappValido(whatsapp))
    erros.whatsapp = "Esse número não parece completo. Confira o DDD.";

  // E-mail é opcional nas duas origens: o retorno acontece no WhatsApp. Mas se
  // a pessoa digitou, tem que estar certo, senão vira contato morto no CRM.
  if (email && !emailValido(email)) erros.email = "Confira o endereço de e-mail.";

  if (Object.keys(erros).length > 0) return { ok: false, erros };

  return {
    ok: true,
    lead: {
      origem,
      nome,
      whatsapp,
      email,
      /*
        Só a home tem quiz. Na origem `agenda-cheia` o campo vem vazio, e é isso
        que mantém as duas origens no mesmo contrato sem inventar resposta.
      */
      qualificacao:
        origem === "site" ? sanitizarRespostas(formData.get("respostas")) : {},
      clinica: ler("clinica"),
      cidade: ler("cidade"),
      mensagem,
      pagina: PAGINA_POR_ORIGEM[origem],
    },
  };
}
