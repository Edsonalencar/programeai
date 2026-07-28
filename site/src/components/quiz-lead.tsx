"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useActionState, useCallback, useEffect, useRef, useState } from "react";
import { IconeWhatsapp } from "@/components/marca";
import { classesBotao } from "@/components/ui/botao";
import { registrarLead } from "@/app/acoes/leads";
import { ESTADO_INICIAL } from "@/lib/leads";
import {
  diagnosticar,
  perguntas,
  type PerguntaQuiz,
  type RespostasQuiz,
} from "@/lib/quiz";
import { cta } from "@/lib/site";

/*
  O quiz de qualificação, na tela.

  O que faz ele parecer avanço e não formulário fatiado:

  1. Uma pergunta por tela, e escolha única avança sozinha no clique. Sem botão
     "próximo" a interação vira uma sequência de decisões, não de preenchimentos.
  2. Barra de progresso que cresce, contador e rótulo do passo. A pessoa sempre
     sabe onde está e quanto falta, que é o que mata a sensação de poço sem fim.
  3. Transição lateral que segue a direção da navegação. Avançar entra pela
     direita, voltar entra pela esquerda: o movimento conta a história certa.
  4. Voltar sempre disponível, com as respostas preservadas. Poder desfazer é o
     que faz responder rápido parecer seguro.
  5. Teclado: número escolhe, seta volta e avança. Quem se acostuma responde os
     seis passos sem tocar no mouse.
  6. Altura mínima estável no palco, pra tela curta e tela longa não sacudirem o
     layout na troca.

  A ordem e o conteúdo das perguntas ficam em src/lib/quiz.ts, com o porquê de
  cada posição. Aqui é só apresentação e navegação.
*/

const ROTULO = "text-apoio font-medium text-ink";
const CAMPO =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-corpo text-ink transition-colors placeholder:text-muted/60 hover:border-muted/40 focus:border-teal";

/** Passo do contato: fica depois das perguntas, por isso é o último índice. */
const TOTAL = perguntas.length + 1;

/** Altura do header fixo mais um respiro. Abaixo disso o topo do cartão fica escondido. */
const FOLGA_TOPO = 96;

/**
 * Mantém o topo do cartão visível quando o conteúdo troca.
 *
 * Sem isso o quiz quebra justamente onde deveria brilhar: cada passo tem altura
 * diferente, então ao responder uma opção lá embaixo a pessoa aterrissa no meio
 * da pergunta seguinte, com o título e o progresso acima da viewport. Parece que
 * a página pulou, não que ela avançou.
 *
 * Só corrige quando o topo já saiu de vista. Rolagem gratuita, quando não tem
 * nada errado no enquadramento, incomoda mais que ajuda.
 */
function enquadrar(elemento: HTMLElement | null, semMovimento: boolean | null) {
  if (!elemento) return;

  const topo = elemento.getBoundingClientRect().top;
  if (topo >= FOLGA_TOPO) return;

  window.scrollBy({
    top: topo - FOLGA_TOPO,
    behavior: semMovimento ? "auto" : "smooth",
  });
}

function Progresso({ passo }: { passo: number }) {
  const feitos = Math.min(passo, TOTAL);
  const rotulo =
    passo < perguntas.length ? perguntas[passo].rotulo : "Quase lá";

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-mono text-rotulo text-teal uppercase">{rotulo}</p>
        <p className="font-mono text-rotulo text-muted">
          {Math.min(passo + 1, TOTAL)} de {TOTAL}
        </p>
      </div>

      {/*
        `aria-hidden` porque a barra é redundante: o contador ao lado já diz a
        mesma coisa em texto, e leitor de tela não precisa ouvir duas vezes.
      */}
      <div
        aria-hidden="true"
        className="mt-3 h-1 w-full overflow-hidden rounded-full bg-line"
      >
        <motion.div
          className="h-full rounded-full bg-teal"
          initial={false}
          animate={{ width: `${(feitos / TOTAL) * 100}%` }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

type PropsOpcoes = {
  pergunta: PerguntaQuiz;
  marcadas: string[];
  onEscolher: (valor: string) => void;
};

function Opcoes({ pergunta, marcadas, onEscolher }: PropsOpcoes) {
  return (
    <div className="mt-7 space-y-2.5">
      {pergunta.opcoes.map((opcao, indice) => {
        const marcada = marcadas.includes(opcao.valor);

        return (
          <button
            key={opcao.valor}
            type="button"
            onClick={() => onEscolher(opcao.valor)}
            aria-pressed={pergunta.multipla ? marcada : undefined}
            className={`group flex w-full items-center gap-4 rounded-xl border px-5 py-4 text-left transition-all duration-200 ${
              marcada
                ? "border-teal bg-teal-soft/45"
                : "border-line bg-white hover:border-teal/55 hover:bg-teal-soft/20 hover:shadow-[0_12px_30px_-24px_rgba(14,124,123,0.6)]"
            }`}
          >
            {/*
              O número não é enfeite: é o atalho de teclado à mostra. Quem
              percebe responde o quiz inteiro pelo teclado.
            */}
            <span
              aria-hidden="true"
              className={`font-mono text-rotulo flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border tracking-normal transition-colors ${
                marcada
                  ? "border-teal bg-teal text-white"
                  : "border-line text-muted group-hover:border-teal/55 group-hover:text-teal"
              }`}
            >
              {marcada ? <Check className="h-4 w-4" /> : indice + 1}
            </span>

            <span className="min-w-0">
              <span className="text-corpo block font-medium text-ink text-pretty">
                {opcao.rotulo}
              </span>
              {opcao.apoio ? (
                <span className="text-apoio mt-0.5 block text-muted text-pretty">
                  {opcao.apoio}
                </span>
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function QuizLead() {
  const [passo, setPasso] = useState(0);
  const [direcao, setDirecao] = useState(1);
  const [respostas, setRespostas] = useState<RespostasQuiz>({});
  const [estado, acao, pendente] = useActionState(registrarLead, ESTADO_INICIAL);
  const semMovimento = useReducedMotion();
  const palco = useRef<HTMLDivElement>(null);

  const noContato = passo === perguntas.length;
  const pergunta = noContato ? null : perguntas[passo];
  const marcadas = pergunta ? (respostas[pergunta.id] ?? []) : [];

  const avancar = useCallback(() => {
    setDirecao(1);
    setPasso((atual) => Math.min(atual + 1, perguntas.length));
  }, []);

  const voltar = useCallback(() => {
    setDirecao(-1);
    setPasso((atual) => Math.max(atual - 1, 0));
  }, []);

  const escolher = useCallback(
    (valor: string) => {
      if (!pergunta) return;

      if (pergunta.multipla) {
        setRespostas((atuais) => {
          const antes = atuais[pergunta.id] ?? [];
          const depois = antes.includes(valor)
            ? antes.filter((v) => v !== valor)
            : [...antes, valor];
          return { ...atuais, [pergunta.id]: depois };
        });
        return;
      }

      setRespostas((atuais) => ({ ...atuais, [pergunta.id]: [valor] }));
      /*
        Escolha única avança sozinha, com um respiro de 200ms. Sem a pausa a tela
        troca antes de a pessoa ver o que marcou, e a interação parece engasgo em
        vez de resposta.
      */
      window.setTimeout(avancar, 200);
    },
    [avancar, pergunta],
  );

  /*
    O quiz só escuta teclado enquanto está na tela.

    A primeira versão prendia o listener ao próprio cartão, o que parecia mais
    seguro e simplesmente não funcionava: evento de teclado sobe do elemento com
    foco, e depois de clicar numa opção que desmonta o foco volta pro body, fora
    do cartão. Então o listener é do documento, e a visibilidade é o que impede
    de roubar o "1" de quem está em outra parte da página.
  */
  const visivel = useRef(false);

  useEffect(() => {
    const alvo = palco.current;
    if (!alvo) return;

    const observador = new IntersectionObserver(
      ([entrada]) => {
        visivel.current = entrada.isIntersecting;
      },
      { threshold: 0.35 },
    );

    observador.observe(alvo);
    return () => observador.disconnect();
  }, []);

  useEffect(() => {
    function aoTeclar(evento: KeyboardEvent) {
      if (!visivel.current) return;
      if (evento.metaKey || evento.ctrlKey || evento.altKey) return;

      const alvo = evento.target;
      const digitando =
        alvo instanceof HTMLElement &&
        (["INPUT", "TEXTAREA", "SELECT"].includes(alvo.tagName) ||
          alvo.isContentEditable);
      if (digitando) return;

      if (evento.key === "ArrowLeft" && passo > 0) {
        evento.preventDefault();
        voltar();
        return;
      }

      if (!pergunta) return;

      if (evento.key === "ArrowRight" && marcadas.length > 0) {
        evento.preventDefault();
        avancar();
        return;
      }

      const numero = Number(evento.key);
      if (Number.isInteger(numero) && numero >= 1 && numero <= pergunta.opcoes.length) {
        evento.preventDefault();
        escolher(pergunta.opcoes[numero - 1].valor);
      }
    }

    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [avancar, escolher, marcadas.length, passo, pergunta, voltar]);

  /*
    Ao trocar de passo, o foco vai pro título da pergunta nova.

    Sem isso, quem usa leitor de tela ou só teclado fica com o foco num botão que
    acabou de desaparecer e não recebe aviso nenhum de que a pergunta mudou.
    `preventScroll` porque mover o foco não pode arrastar a página: o cartão já
    está enquadrado, e o pulo desmancharia justamente a fluidez.
  */
  const primeiraPintura = useRef(true);

  useEffect(() => {
    if (primeiraPintura.current) {
      primeiraPintura.current = false;
      return;
    }

    enquadrar(palco.current, semMovimento);
    palco.current?.querySelector<HTMLElement>("[data-titulo-passo]")?.focus({
      preventScroll: true,
    });
  }, [passo, semMovimento]);

  const duracao = semMovimento ? 0 : 0.22;
  const deslocamento = semMovimento ? 0 : 28;

  if (estado.status === "enviado") {
    return <Diagnostico respostas={respostas} />;
  }

  return (
    <div
      ref={palco}
      tabIndex={-1}
      className="rounded-2xl border border-line bg-white/90 p-6 shadow-[0_24px_60px_-40px_rgba(11,18,32,0.35)] backdrop-blur-sm sm:p-9"
    >
      <Progresso passo={passo} />

      {/* Altura mínima segura o layout: sem ela, cada troca de passo empurra a página. */}
      <div className="mt-8 min-h-96 sm:min-h-88">
        <AnimatePresence initial={false} mode="wait" custom={direcao}>
          <motion.div
            key={passo}
            initial={{ opacity: 0, x: direcao * deslocamento }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direcao * -deslocamento }}
            transition={{ duration: duracao, ease: [0.22, 1, 0.36, 1] }}
          >
            {pergunta ? (
              <>
                <h3
                  data-titulo-passo
                  tabIndex={-1}
                  className="font-display text-subtitulo font-bold text-balance outline-none"
                >
                  {pergunta.titulo}
                </h3>
                {pergunta.apoio ? (
                  <p className="text-apoio mt-2.5 max-w-[52ch] text-muted text-pretty">
                    {pergunta.apoio}
                  </p>
                ) : null}

                <Opcoes
                  pergunta={pergunta}
                  marcadas={marcadas}
                  onEscolher={escolher}
                />

                {pergunta.multipla ? (
                  <div className="mt-6 flex justify-end">
                    <button
                      type="button"
                      onClick={avancar}
                      className={classesBotao({
                        variante: marcadas.length ? "primario" : "fantasma",
                      })}
                    >
                      {marcadas.length ? "Continuar" : "Nenhuma dessas"}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                ) : null}
              </>
            ) : (
              <PassoContato acao={acao} pendente={pendente} estado={estado} respostas={respostas} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-2 flex items-center justify-between gap-4 border-t border-line pt-5">
        <button
          type="button"
          onClick={voltar}
          disabled={passo === 0}
          className="text-apoio inline-flex items-center gap-1.5 text-muted transition-colors hover:text-ink disabled:opacity-0"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </button>
        <p className="text-apoio hidden text-muted/70 sm:block">
          Use os números do teclado pra responder mais rápido
        </p>
      </div>
    </div>
  );
}

type PropsContato = {
  acao: (formData: FormData) => void;
  pendente: boolean;
  estado: typeof ESTADO_INICIAL;
  respostas: RespostasQuiz;
};

function PassoContato({ acao, pendente, estado, respostas }: PropsContato) {
  return (
    <form action={acao} noValidate>
      <input type="hidden" name="origem" value="site" />
      {/*
        As respostas viajam como JSON num campo escondido, e o servidor as
        peneira contra a lista de opções antes de aceitar. Ver `sanitizarRespostas`.
      */}
      <input type="hidden" name="respostas" value={JSON.stringify(respostas)} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="quiz-armadilha">Não preencha este campo</label>
        <input id="quiz-armadilha" type="text" name="site-url" tabIndex={-1} autoComplete="off" />
      </div>

      <h3
        data-titulo-passo
        tabIndex={-1}
        className="font-display text-subtitulo font-bold text-balance outline-none"
      >
        Pronto. Pra quem eu mando a leitura?
      </h3>
      <p className="text-apoio mt-2.5 max-w-[52ch] text-muted text-pretty">
        Eu te mando a leitura no WhatsApp. Se deixar o e-mail, mando também por
        escrito, pra você reler e mostrar a quem decide com você.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="quiz-nome" className={ROTULO}>
            Seu nome
          </label>
          <input
            id="quiz-nome"
            name="nome"
            type="text"
            required
            autoComplete="name"
            defaultValue={estado.valores.nome ?? ""}
            aria-invalid={Boolean(estado.erros.nome)}
            aria-describedby={estado.erros.nome ? "quiz-nome-erro" : undefined}
            placeholder="Como te chamo?"
            className={`${CAMPO} mt-2 ${estado.erros.nome ? "border-alerta" : ""}`}
          />
          {estado.erros.nome ? (
            <p id="quiz-nome-erro" className="text-apoio mt-1.5 text-alerta">
              {estado.erros.nome}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="quiz-whatsapp" className={ROTULO}>
            WhatsApp
          </label>
          <input
            id="quiz-whatsapp"
            name="whatsapp"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel-national"
            defaultValue={estado.valores.whatsapp ?? ""}
            aria-invalid={Boolean(estado.erros.whatsapp)}
            aria-describedby={estado.erros.whatsapp ? "quiz-whatsapp-erro" : undefined}
            placeholder="(84) 99999-0000"
            className={`${CAMPO} mt-2 ${estado.erros.whatsapp ? "border-alerta" : ""}`}
          />
          {estado.erros.whatsapp ? (
            <p id="quiz-whatsapp-erro" className="text-apoio mt-1.5 text-alerta">
              {estado.erros.whatsapp}
            </p>
          ) : null}
        </div>

        {/*
          E-mail é opcional de propósito: campo obrigatório a mais é gente que
          desiste no último passo, e o retorno de verdade acontece no WhatsApp.
          O que o rótulo faz é dizer o que a pessoa GANHA ao preencher, porque
          "e-mail (opcional)" sem motivo nenhum quase ninguém preenche.
        */}
        <div className="sm:col-span-2">
          <label htmlFor="quiz-email" className={ROTULO}>
            E-mail
            <span className="font-normal text-muted/70">
              {" "}
              (opcional, pra receber a leitura por escrito)
            </span>
          </label>
          <input
            id="quiz-email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={estado.valores.email ?? ""}
            aria-invalid={Boolean(estado.erros.email)}
            aria-describedby={estado.erros.email ? "quiz-email-erro" : undefined}
            placeholder="seu@email.com"
            className={`${CAMPO} mt-2 ${estado.erros.email ? "border-alerta" : ""}`}
          />
          {estado.erros.email ? (
            <p id="quiz-email-erro" className="text-apoio mt-1.5 text-alerta">
              {estado.erros.email}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="quiz-mensagem" className={ROTULO}>
            Algo que eu deva saber antes
            <span className="font-normal text-muted/70"> (opcional)</span>
          </label>
          <textarea
            id="quiz-mensagem"
            name="mensagem"
            rows={3}
            defaultValue={estado.valores.mensagem ?? ""}
            placeholder="Contexto, prazo apertado, alguma restrição..."
            className={`${CAMPO} mt-2 resize-y`}
          />
        </div>
      </div>

      <p aria-live="polite" className="text-apoio mt-4 min-h-5 text-alerta">
        {estado.status === "erro" ? estado.mensagem : ""}
      </p>

      <div className="mt-1 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        {/*
          Largura cheia no celular não é só estética. O botão flutuante do
          WhatsApp é fixo no canto inferior direito, e em tela de 320 a 360px ele
          disputa a mesma faixa horizontal do CTA. Ocupando a linha inteira sobra
          área de toque à esquerda da bolha em qualquer rolagem.
        */}
        <button
          type="submit"
          disabled={pendente}
          className={`${classesBotao({ tamanho: "lg" })} w-full shrink-0 disabled:opacity-70 sm:w-auto`}
        >
          {pendente ? "Lendo suas respostas..." : "Ver meu diagnóstico"}
        </button>
        {/*
          A frase diz TODOS os usos do dado, inclusive o envio ocasional. É o
          consentimento sendo dado onde o dado é coletado, e é o que sustenta o
          e-mail de nutrição depois. Prometer "só pra responder seu contato" e
          mandar carta quinzenal seria quebrar a promessa que a própria página fez.
        */}
        <p className="text-apoio max-w-[46ch] text-center text-muted sm:text-right">
          Seus dados ficam comigo. Deixando o e-mail, mando a leitura e, de vez
          em quando, o que aprendo resolvendo isso. Você sai quando quiser.
        </p>
      </div>
    </form>
  );
}

function Diagnostico({ respostas }: { respostas: RespostasQuiz }) {
  const leitura = diagnosticar(respostas);
  const semMovimento = useReducedMotion();
  const caixa = useRef<HTMLDivElement>(null);

  /*
    O diagnóstico é a tela mais alta do fluxo e substitui o cartão do quiz. Sem
    reenquadrar, a pessoa termina de preencher o contato e a recompensa aparece
    com o título fora da tela, que é o pior lugar possível pra ela aparecer.
  */
  useEffect(() => {
    enquadrar(caixa.current, semMovimento);
  }, [semMovimento]);

  return (
    <div
      ref={caixa}
      role="status"
      className="rounded-2xl border border-line bg-white/90 p-6 shadow-[0_24px_60px_-40px_rgba(11,18,32,0.35)] backdrop-blur-sm sm:p-9"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-soft text-teal">
          <Check className="h-5 w-5" aria-hidden="true" />
        </span>
        <p className="font-mono text-rotulo text-teal uppercase">Sua leitura</p>
      </div>

      <h3 className="font-display text-h3 mt-5 font-extrabold text-balance">
        {leitura.titulo}
      </h3>

      <div className="mt-5 space-y-4">
        {leitura.leitura.map((paragrafo) => (
          <p key={paragrafo} className="text-corpo max-w-[58ch] text-muted text-pretty">
            {paragrafo}
          </p>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-teal-soft bg-mist/70 p-6">
        <p className="font-mono text-rotulo text-teal uppercase">
          Por onde eu começaria
        </p>
        <p className="text-lead mt-3 font-semibold text-ink text-balance">
          {leitura.caminho.nome}
        </p>
        <p className="text-corpo mt-2.5 max-w-[54ch] text-muted text-pretty">
          {leitura.caminho.texto}
        </p>
      </div>

      <p className="text-corpo mt-7 max-w-[56ch] text-muted text-pretty">
        {leitura.proximoPasso}
      </p>

      {/*
        Quem disse que só está pesquisando não recebe convite pra reunião. É a
        regra de moderar o entusiasmo: empurrar call em quem não pediu queima a
        autoridade que o diagnóstico acabou de construir.
      */}
      {leitura.tom === "conversa" ? (
        <div className="mt-7">
          <a
            href={cta.diagnostico}
            target="_blank"
            rel="noopener noreferrer"
            className={classesBotao({ tamanho: "lg" })}
          >
            <IconeWhatsapp className="h-4.5 w-4.5" />
            Adiantar a conversa agora
          </a>
        </div>
      ) : null}
    </div>
  );
}
