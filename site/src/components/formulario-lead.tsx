"use client";

import { Check } from "lucide-react";
import { useActionState, useId, type ReactNode } from "react";
import { registrarLead } from "@/app/acoes/leads";
import { classesBotao } from "@/components/ui/botao";
import {
  CAMPO_ARMADILHA,
  ESTADO_INICIAL,
  type CampoLead,
  type EstadoFormulario,
  type OrigemLead,
} from "@/lib/leads";

/*
  Formulário de captação, hoje usado só pelo Agenda Cheia.

  A home passou a usar o quiz (src/components/quiz-lead.tsx), que qualifica de
  verdade e devolve um diagnóstico. Este componente continua aqui porque o
  Agenda Cheia ainda não foi refeito, e o tema `site` segue mantido pra qualquer
  página que precise de um formulário simples enquanto isso.

  Um componente só serve as duas marcas porque a lógica é idêntica (mesma ação,
  mesma validação, mesmo estado) e só a pele muda. O tema vem da origem e não de
  uma prop separada: assim não existe a combinação errada de um formulário do
  Agenda Cheia pintado de teal.

  Quatro decisões que valem explicar:

  1. Pergunta pouco. Nome e WhatsApp bastam pra responder; o resto é opcional.
     Cada campo obrigatório a mais é gente que desiste no meio.
  2. O erro nunca é só cor. Campo inválido ganha borda, `aria-invalid` e uma
     frase escrita embaixo, que é o que serve pra quem não distingue a cor e pra
     quem usa leitor de tela.
  3. O botão desabilita enquanto envia, mas o texto também muda. Botão apagado
     sem explicação passa por site quebrado.
  4. Depois do envio, o formulário sai da tela e dá lugar à confirmação. Deixar
     os campos vazios no lugar faz a pessoa achar que não foi.
*/

type Tema = {
  /**
   * O cartão em volta. Fica no tema, e não na seção que chama o componente,
   * porque a confirmação ocupa o mesmo cartão depois do envio: se cada estado
   * trouxesse a sua moldura, o sucesso apareceria como caixa dentro de caixa.
   */
  caixa: string;
  rotulo: string;
  campo: string;
  campoErro: string;
  erro: string;
  dica: string;
  aviso: string;
  botao: string;
  marcaSucesso: string;
  tituloSucesso: string;
  textoSucesso: string;
};

const TEMAS: Record<OrigemLead, Tema> = {
  site: {
    caixa:
      "rounded-2xl border border-line bg-white/85 p-6 shadow-[0_24px_60px_-40px_rgba(11,18,32,0.35)] backdrop-blur-sm sm:p-9",
    rotulo: "text-apoio font-medium text-ink",
    campo:
      "w-full rounded-xl border border-line bg-white px-4 py-3 text-corpo text-ink transition-colors placeholder:text-muted/60 hover:border-muted/40 focus:border-teal",
    campoErro: "border-alerta hover:border-alerta",
    erro: "text-apoio text-alerta",
    dica: "font-normal text-muted/70",
    aviso: "text-apoio text-muted",
    botao: classesBotao({ variante: "primario", tamanho: "lg" }),
    marcaSucesso: "bg-teal-soft text-teal",
    tituloSucesso: "font-display text-subtitulo font-bold text-ink",
    textoSucesso: "text-corpo text-muted",
  },
  "agenda-cheia": {
    caixa: "border-ac-linha bg-ac-carvao/40 rounded-2xl border p-6 sm:p-9",
    rotulo: "text-apoio text-ac-marfim/80 font-medium",
    campo:
      "border-ac-linha bg-ac-carvao/60 text-corpo text-ac-marfim placeholder:text-ac-marfim/30 focus:border-ac-champagne hover:border-ac-linha/80 w-full rounded-xl border px-4 py-3 transition-colors",
    campoErro: "border-ac-alerta hover:border-ac-alerta",
    erro: "text-apoio text-ac-alerta",
    dica: "text-ac-marfim/35 font-normal",
    aviso: "text-apoio text-ac-marfim/45",
    botao: classesBotao({ variante: "champagne", tamanho: "lg" }),
    marcaSucesso: "bg-ac-champagne/15 text-ac-champagne",
    tituloSucesso: "font-editorial text-ac-h3 text-ac-marfim",
    textoSucesso: "text-corpo text-ac-marfim/65",
  },
};

type PropsCampo = {
  id: string;
  campo: CampoLead;
  rotulo: string;
  opcional?: boolean;
  estado: EstadoFormulario;
  tema: Tema;
  children: (props: {
    id: string;
    name: CampoLead;
    className: string;
    defaultValue: string;
    "aria-invalid": boolean;
    "aria-describedby": string | undefined;
  }) => ReactNode;
};

function Campo({
  id,
  campo,
  rotulo,
  opcional,
  estado,
  tema,
  children,
}: PropsCampo) {
  const erro = estado.erros[campo];
  const idErro = `${id}-erro`;

  return (
    <div>
      <label htmlFor={id} className={tema.rotulo}>
        {rotulo}
        {opcional ? <span className={tema.dica}> (opcional)</span> : null}
      </label>
      <div className="mt-2">
        {children({
          id,
          name: campo,
          className: `${tema.campo} ${erro ? tema.campoErro : ""}`,
          defaultValue: estado.valores[campo] ?? "",
          "aria-invalid": Boolean(erro),
          "aria-describedby": erro ? idErro : undefined,
        })}
      </div>
      {erro ? (
        <p id={idErro} className={`${tema.erro} mt-1.5`}>
          {erro}
        </p>
      ) : null}
    </div>
  );
}

export function FormularioLead({ origem }: { origem: OrigemLead }) {
  const [estado, acao, pendente] = useActionState(registrarLead, ESTADO_INICIAL);
  const base = useId();
  const tema = TEMAS[origem];
  const clinica = origem === "agenda-cheia";
  const id = (campo: CampoLead) => `${base}-${campo}`;

  if (estado.status === "enviado") {
    return (
      <div className={`${tema.caixa} py-12 text-center sm:py-14`} role="status">
        <span
          className={`${tema.marcaSucesso} mx-auto flex h-12 w-12 items-center justify-center rounded-full`}
        >
          <Check className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className={`${tema.tituloSucesso} mt-5 text-balance`}>
          Deu certo, seu contato chegou
        </p>
        <p className={`${tema.textoSucesso} mx-auto mt-3 max-w-[38ch] text-pretty`}>
          {estado.mensagem}
        </p>
      </div>
    );
  }

  return (
    <form action={acao} noValidate className={`${tema.caixa} text-left`}>
      <input type="hidden" name="origem" value={origem} />

      {/*
        Campo-armadilha contra robô de formulário. Sai do fluxo visual e da
        ordem de tabulação, e `aria-hidden` mantém leitor de tela longe dele.
        Não usa `display: none` porque parte dos robôs ignora campo escondido
        assim, e o objetivo é justamente que eles preencham.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor={`${base}-armadilha`}>Não preencha este campo</label>
        <input
          id={`${base}-armadilha`}
          type="text"
          name={CAMPO_ARMADILHA}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Campo
          id={id("nome")}
          campo="nome"
          rotulo="Seu nome"
          estado={estado}
          tema={tema}
        >
          {(props) => (
            <input
              {...props}
              type="text"
              required
              autoComplete="name"
              placeholder={clinica ? "Dra. Marina Costa" : "Como te chamo?"}
            />
          )}
        </Campo>

        <Campo
          id={id("whatsapp")}
          campo="whatsapp"
          rotulo="WhatsApp"
          estado={estado}
          tema={tema}
        >
          {(props) => (
            <input
              {...props}
              type="tel"
              required
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="(84) 99999-0000"
            />
          )}
        </Campo>

        {clinica ? (
          <>
            <Campo
              id={id("clinica")}
              campo="clinica"
              rotulo="Nome da clínica"
              opcional
              estado={estado}
              tema={tema}
            >
              {(props) => (
                <input
                  {...props}
                  type="text"
                  autoComplete="organization"
                  placeholder="Como aparece pra paciente"
                />
              )}
            </Campo>

            <Campo
              id={id("cidade")}
              campo="cidade"
              rotulo="Cidade"
              opcional
              estado={estado}
              tema={tema}
            >
              {(props) => (
                <input
                  {...props}
                  type="text"
                  autoComplete="address-level2"
                  placeholder="Onde a clínica atende"
                />
              )}
            </Campo>
          </>
        ) : (
          <Campo
            id={id("email")}
            campo="email"
            rotulo="E-mail"
            opcional
            estado={estado}
            tema={tema}
          >
            {(props) => (
              <input
                {...props}
                type="email"
                autoComplete="email"
                placeholder="voce@suaempresa.com.br"
              />
            )}
          </Campo>
        )}

        <div className="sm:col-span-2">
          <Campo
            id={id("mensagem")}
            campo="mensagem"
            rotulo={clinica ? "Conte um pouco da sua rotina" : "O que precisa resolver"}
            opcional
            estado={estado}
            tema={tema}
          >
            {(props) => (
              <textarea
                {...props}
                rows={4}
                className={`${props.className} resize-y`}
                placeholder={
                  clinica
                    ? "Quantas faltas você teve no último mês? Como a agenda funciona hoje?"
                    : "Onde dói hoje: o site não traz cliente, a operação vive em planilha, o atendimento não dá conta..."
                }
              />
            )}
          </Campo>
        </div>
      </div>

      {/*
        `aria-live` faz o leitor de tela anunciar o erro geral sem a pessoa
        precisar caçar a mensagem na tela. Fica sempre no DOM, com a região
        vazia enquanto não há nada a dizer: região inserida depois do fato às
        vezes não é anunciada.
      */}
      <p aria-live="polite" className={`${tema.erro} mt-4 min-h-5`}>
        {estado.status === "erro" ? estado.mensagem : ""}
      </p>

      <div className="mt-3 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        {/* `shrink-0` porque no flex do rodapé o botão cedia largura pro aviso ao lado e o rótulo quebrava em duas linhas. */}
        <button
          type="submit"
          disabled={pendente}
          className={`${tema.botao} shrink-0 disabled:opacity-70`}
        >
          {pendente ? "Enviando..." : "Quero conversar"}
        </button>
        <p className={`${tema.aviso} text-center sm:text-right`}>
          Seus dados ficam comigo, só pra responder seu contato.
        </p>
      </div>
    </form>
  );
}
