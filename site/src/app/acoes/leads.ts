"use server";

import { enviarEmail } from "@/lib/email";
import { emailDeDiagnostico } from "@/lib/email-diagnostico";
import { entregarLead } from "@/lib/entrega-lead";
import { diagnosticar } from "@/lib/quiz";
import {
  CAMPO_ARMADILHA,
  CAMPOS_POR_ORIGEM,
  ESTADO_INICIAL,
  validarLead,
  type EstadoFormulario,
  type Lead,
  type OrigemLead,
} from "@/lib/leads";

/*
  A Server Action que recebe o formulário das duas páginas.

  Vale lembrar o que o guia do Next diz sobre isso: uma Server Action é um POST
  público contra a rota que a renderiza. Não existe "só chega pelo formulário".
  Por isso tudo aqui trata a entrada como se viesse de um desconhecido, que é
  exatamente o caso: é um formulário de captação, aberto na internet.

  Arquivo com `"use server"` só exporta função assíncrona. O tipo do estado e o
  valor inicial vivem em `lib/leads.ts` por causa dessa regra.
*/

function ecoar(formData: FormData, origem: OrigemLead) {
  const valores: Record<string, string> = {};
  for (const campo of CAMPOS_POR_ORIGEM[origem]) {
    const valor = formData.get(campo);
    if (typeof valor === "string") valores[campo] = valor;
  }
  return valores;
}

function sucesso(origem: OrigemLead) {
  return origem === "agenda-cheia"
    ? "Recebi seus dados. Eu mesmo te chamo no WhatsApp pra marcar os quinze minutos de conversa."
    : "Recebi seus dados. Eu mesmo respondo no WhatsApp pra entender o que o seu negócio precisa.";
}

/**
 * Manda a leitura por e-mail pra quem deixou endereço.
 *
 * Só acontece quando os dois existem: e-mail informado (é campo opcional) e
 * respostas do quiz (o Agenda Cheia ainda usa formulário, e formulário não gera
 * diagnóstico). Sem os dois, não há o que entregar e a função sai calada.
 *
 * **Nunca lança.** Neste ponto o lead já está no CRM, e a pessoa já está vendo o
 * diagnóstico na tela: derrubar a resposta por causa de um SMTP fora do ar
 * transformaria um problema de e-mail em lead perdido. A falha vai pro log com o
 * mesmo prefixo do resto da captação, pra ser achada depois.
 */
async function enviarDiagnostico(lead: Lead) {
  if (!lead.email || Object.keys(lead.qualificacao).length === 0) return;

  try {
    const resultado = await enviarEmail(
      emailDeDiagnostico({
        nome: lead.nome,
        email: lead.email,
        diagnostico: diagnosticar(lead.qualificacao),
      }),
    );
    if (resultado.status === "desabilitado") {
      console.warn("[lead] SMTP não configurado: diagnóstico não foi enviado.");
    }
  } catch (erro) {
    console.error("[lead] falha ao enviar o diagnóstico por e-mail:", erro);
  }
}

export async function registrarLead(
  _anterior: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  const origemBruta = formData.get("origem");
  const origem: OrigemLead =
    origemBruta === "agenda-cheia" ? "agenda-cheia" : "site";

  /*
    Campo-armadilha: fica escondido no formulário e nenhum humano o vê, então
    valor preenchido é robô. A resposta é a mesma de um envio bem-sucedido, de
    propósito. Dizer "recusado" ensinaria o robô a tentar de novo sem o campo.
  */
  const armadilha = formData.get(CAMPO_ARMADILHA);
  if (typeof armadilha === "string" && armadilha.trim()) {
    return { ...ESTADO_INICIAL, status: "enviado", mensagem: sucesso(origem) };
  }

  const validacao = validarLead(formData, origem);

  if (!validacao.ok) {
    return {
      status: "erro",
      mensagem: "Confira os campos marcados abaixo.",
      erros: validacao.erros,
      valores: ecoar(formData, origem),
    };
  }

  try {
    await entregarLead(validacao.lead);
  } catch (erro) {
    /*
      `entregarLead` já cai no registro em log quando nenhum destino responde,
      então chegar aqui é falha inesperada de verdade. A pessoa precisa saber
      que a mensagem não chegou e ter um caminho que funciona agora, que é o
      WhatsApp logo abaixo do formulário.
    */
    console.error("[lead] falha ao entregar:", erro);
    return {
      status: "erro",
      mensagem:
        "Não consegui registrar seu contato agora. Tenta de novo em instantes ou chama no WhatsApp aqui embaixo.",
      erros: {},
      valores: ecoar(formData, origem),
    };
  }

  /*
    Depois de o lead estar entregue, e nunca antes: a ordem é o que garante que
    uma falha de e-mail não custe o lead. Aguardado (e não solto em segundo
    plano) porque o runtime pode encerrar a invocação assim que a ação retorna,
    e promessa pendente nesse momento morre sem enviar e sem log.
  */
  await enviarDiagnostico(validacao.lead);

  return { ...ESTADO_INICIAL, status: "enviado", mensagem: sucesso(origem) };
}
