import type { ReactNode } from "react";
import {
  BadgeCheck,
  BatteryFull,
  CheckCheck,
  ChevronLeft,
  CornerUpLeft,
  MapPin,
  Mic,
  MoreVertical,
  Paperclip,
  Search,
  Signal,
  Smile,
  Star,
  Store,
  Video,
  Wifi,
} from "lucide-react";

/*
  Mockups montados só com div e Tailwind, sem uma única imagem.
  Vantagem: nítido em qualquer tela, pesa zero no carregamento, e dá pra mostrar
  produto antes de ter print de cliente pra publicar.

  Tipografia daqui usa a sub-escala `tela-*` de globals.css, não a escala do
  site. É interface simulada em tamanho reduzido: se usasse os 17px do corpo,
  pararia de ler como uma tela de verdade. O piso é 11px (tela-mini), e nada
  aqui é texto de leitura, tudo é cenário.
*/

/** Moldura de navegador, versão clara. */
function Janela({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_40px_80px_-40px_rgba(11,18,32,0.28)]">
      <div className="flex items-center gap-3 border-b border-line bg-mist px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e5e7eb]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e5e7eb]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e5e7eb]" />
        </div>
        <div className="flex-1 truncate rounded-full bg-white px-3 py-1 font-mono text-tela text-muted">
          {url}
        </div>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

/*
  Conversa de WhatsApp, montada peça por peça. A tela precisa ser reconhecida
  como WhatsApp antes de ser lida, então o que carrega o reconhecimento é a
  estrutura: barra de status do aparelho, cabeçalho com avatar e nome do
  contato, papel de parede bege, balão com bico, hora dentro do balão, tique
  duplo de lida e o campo de mensagem embaixo.

  A única troca em relação ao app real é a cor de acento: teal da marca no lugar
  do verde do WhatsApp. O verde brigaria com a identidade e a forma já entrega
  o reconhecimento sozinha.
*/

/** Sombra rasa dos balões e cartões dentro da conversa. */
const sombraBalao = "shadow-[0_1px_1px_rgba(11,18,32,0.13)]";

/** Moldura de celular com uma conversa de WhatsApp dentro. */
function ConversaZap({
  contato,
  children,
}: {
  contato: string;
  children: ReactNode;
}) {
  // largura máxima em vez de fixa: 304px fixo estoura o container a 320px de tela
  return (
    <div className="mx-auto w-full max-w-76 overflow-hidden rounded-4xl border border-line bg-white p-2 shadow-[0_40px_80px_-40px_rgba(11,18,32,0.32)]">
      <div className="bg-zap-papel overflow-hidden rounded-[1.6rem]">
        {/* barra de status do aparelho */}
        <div className="font-mono text-tela-mini flex items-center justify-between bg-mist px-4 pt-2 pb-0.5 text-muted">
          <span>9:41</span>
          <span className="flex items-center gap-1">
            <Signal className="h-2.5 w-2.5" strokeWidth={2.5} />
            <Wifi className="h-2.5 w-2.5" strokeWidth={2.5} />
            <BatteryFull className="h-3 w-3" strokeWidth={2} />
          </span>
        </div>

        {/* cabeçalho da conversa */}
        <div className="flex items-center gap-2 border-b border-line bg-mist px-3 pb-2.5">
          <ChevronLeft className="h-4 w-4 shrink-0 text-muted" />
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal text-white">
            <Store className="h-3.5 w-3.5" strokeWidth={2} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1">
              <span className="text-tela-forte truncate font-semibold">
                {contato}
              </span>
              {/* selo de conta verificada, o mesmo do WhatsApp Business */}
              <BadgeCheck className="h-3.5 w-3.5 shrink-0 fill-teal text-white" />
            </div>
            <div className="font-mono text-tela-mini text-muted">
              conta comercial
            </div>
          </div>
          <Video className="h-4 w-4 shrink-0 text-muted" />
          <MoreVertical className="h-4 w-4 shrink-0 text-muted" />
        </div>

        {/* fio da conversa */}
        <div className="space-y-2 px-3 py-3.5">{children}</div>

        {/* campo de mensagem */}
        <div className="flex items-center gap-2 border-t border-line bg-mist px-2.5 py-2">
          <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-white px-2.5 py-1.5">
            <Smile className="h-3.5 w-3.5 shrink-0 text-muted" />
            <span className="text-tela truncate text-muted">Mensagem</span>
            <Paperclip className="ml-auto h-3.5 w-3.5 shrink-0 text-muted" />
          </div>
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal text-white">
            <Mic className="h-3.5 w-3.5" strokeWidth={2} />
          </span>
        </div>
      </div>
    </div>
  );
}

/** Etiqueta de dia no meio da conversa. */
function DiaZap({ texto }: { texto: string }) {
  return (
    <div className="flex justify-center pb-1">
      <span
        className={`font-mono text-tela-mini rounded-md bg-white/70 px-2 py-0.5 tracking-widest text-muted uppercase ${sombraBalao}`}
      >
        {texto}
      </span>
    </div>
  );
}

/** Balão recebido: branco, bico à esquerda. */
function BalaoRecebido({
  hora,
  children,
}: {
  hora: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative max-w-[86%] rounded-lg rounded-tl-none bg-white px-2.5 py-1.5 ${sombraBalao}`}
    >
      {/* bico do balão, o detalhe que faz a forma virar WhatsApp */}
      <span
        aria-hidden="true"
        className="absolute top-0 -left-[0.4rem] h-3 w-[0.4rem] bg-white [clip-path:polygon(100%_0,0_0,100%_65%)]"
      />
      <p className="text-tela leading-snug text-ink/90">{children}</p>
      <span className="font-mono text-tela-mini mt-0.5 block text-right text-muted">
        {hora}
      </span>
    </div>
  );
}

/** Balão enviado: teal claro, bico à direita, tique duplo de lida. */
function BalaoEnviado({
  hora,
  children,
}: {
  hora: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative ml-auto max-w-[86%] rounded-lg rounded-tr-none bg-teal-soft px-2.5 py-1.5 ${sombraBalao}`}
    >
      <span
        aria-hidden="true"
        className="bg-teal-soft absolute top-0 -right-[0.4rem] h-3 w-[0.4rem] [clip-path:polygon(0_0,100%_0,0_65%)]"
      />
      <p className="text-tela leading-snug text-ink/90">{children}</p>
      <span className="font-mono text-tela-mini mt-0.5 flex items-center justify-end gap-1 text-teal">
        {hora}
        <CheckCheck className="h-3 w-3" strokeWidth={3} />
      </span>
    </div>
  );
}

/**
 * Botões de resposta rápida, os mesmos que o WhatsApp Business mostra colados
 * embaixo da mensagem: cartão branco, uma opção por linha, seta de resposta.
 */
function BotoesZap({ opcoes }: { opcoes: string[] }) {
  return (
    <div
      className={`max-w-[86%] overflow-hidden rounded-lg bg-white ${sombraBalao}`}
    >
      {opcoes.map((opcao) => (
        <div
          key={opcao}
          className="text-tela flex items-center justify-center gap-1.5 border-t border-line py-2 font-medium text-teal first:border-t-0"
        >
          <CornerUpLeft className="h-3 w-3" strokeWidth={2.5} />
          {opcao}
        </div>
      ))}
    </div>
  );
}

/**
 * Busca no Google com o negócio do cliente no topo do resultado local.
 * Consulta e endereço ficam genéricos: quem contrata pode ser de qualquer
 * cidade, então citar uma cidade específica aqui sugeriria o contrário.
 */
export function MockupBusca() {
  return (
    <Janela url="google.com/search">
      <div className="flex items-center gap-2 rounded-full border border-line px-3 py-2">
        <Search className="h-3.5 w-3.5 text-muted" strokeWidth={2} />
        {/* consulta genérica de propósito: o site é institucional, não de nicho */}
        <span className="text-tela text-muted">seu serviço perto de mim</span>
      </div>

      <div className="mt-4 rounded-xl border border-teal/30 bg-teal-soft/30 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-tela-forte font-semibold">Seu negócio aqui</div>
            <div className="text-tela mt-0.5 flex items-center gap-1 text-muted">
              <MapPin className="h-3 w-3" strokeWidth={2} />
              a 1,2 km · aberto agora
            </div>
          </div>
          <span className="rounded-full bg-teal px-2 py-0.5 font-mono text-tela-mini text-white">
            1º
          </span>
        </div>
        <div className="mt-3 flex items-center gap-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} className="h-3 w-3 fill-teal text-teal" />
          ))}
          <span className="ml-1 font-mono text-tela-mini text-muted">
            4,9 · 38 avaliações
          </span>
        </div>
        <div className="mt-3 flex gap-2">
          <span className="text-tela rounded-full bg-teal px-3 py-1 font-medium text-white">
            Agendar
          </span>
          <span className="text-tela rounded-full border border-line bg-white px-3 py-1 text-muted">
            Rota
          </span>
        </div>
      </div>

      <div className="mt-3 space-y-2 opacity-40">
        {[0, 1].map((i) => (
          <div key={i} className="rounded-xl border border-line p-3">
            <div className="h-2 w-1/3 rounded-full bg-line" />
            <div className="mt-2 h-2 w-2/3 rounded-full bg-line" />
          </div>
        ))}
      </div>
    </Janela>
  );
}

/**
 * Lembrete automático de WhatsApp, o remédio contra horário perdido. O fio
 * inteiro mostra o ciclo fechando sozinho: o negócio lembra, o cliente toca no
 * botão, a resposta volta na hora e ninguém digitou nada.
 *
 * A legenda fica fora do aparelho de propósito: dentro da tela, tudo tem que
 * ser WhatsApp e nada pode ser recado do site.
 */
export function MockupAgenda() {
  return (
    <div>
      <ConversaZap contato="Seu negócio">
        <DiaZap texto="hoje" />
        <BalaoRecebido hora="14:02">
          Oi, Marina. Seu atendimento é amanhã às 14h. Confirma sua presença?
        </BalaoRecebido>
        <BotoesZap opcoes={["Confirmar", "Reagendar"]} />
        <BalaoEnviado hora="14:04">Confirmar</BalaoEnviado>
        <BalaoRecebido hora="14:04">
          Presença confirmada. Te esperamos amanhã às 14h.
        </BalaoRecebido>
      </ConversaZap>

      <p className="font-mono text-tela-mini mt-5 text-center tracking-widest text-muted uppercase">
        conversa inteira no automático
      </p>
    </div>
  );
}

const etapas = [
  { nome: "Lead", qtd: 12, ativo: true },
  { nome: "Contato", qtd: 8, ativo: true },
  { nome: "Proposta", qtd: 5, ativo: false },
  { nome: "Fechado", qtd: 3, ativo: false },
];

/** Funil de vendas de um sistema sob medida. */
export function MockupCrm() {
  return (
    <Janela url="sistema.seunegocio.com.br/funil">
      <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
        {etapas.map((etapa) => (
          <div key={etapa.nome} className="min-w-0">
            {/* rótulo em cima e contagem embaixo: em 4 colunas estreitas, lado a
                lado os textos se encostam e viram uma linha corrida.
                tracking-normal e truncate porque "Proposta" em 4 colunas a
                320px de tela não tem folga pra tracking nem pra quebra */}
            <div className="font-mono text-tela-mini truncate tracking-normal text-muted uppercase">
              {etapa.nome}
            </div>
            <div
              className={`font-display text-tela-num mt-0.5 leading-none font-extrabold ${etapa.ativo ? "text-teal" : "text-muted"}`}
            >
              {etapa.qtd}
            </div>
            <div
              className={`mt-2 h-1 rounded-full ${etapa.ativo ? "bg-teal" : "bg-line"}`}
            />
            <div className="mt-2.5 space-y-2">

              {Array.from({ length: Math.min(3, etapa.qtd) }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-line bg-mist/60 p-2"
                >
                  <div className="h-1.5 w-2/3 rounded-full bg-line" />
                  <div className="mt-1.5 h-1.5 w-1/3 rounded-full bg-line" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl border border-line bg-mist/60 px-4 py-3">
        <span className="font-mono text-tela-mini min-w-0 tracking-widest text-muted uppercase">
          nada mais se perde no WhatsApp
        </span>
        <span className="font-display text-tela-forte font-bold text-teal">
          R$ 28.400
        </span>
      </div>
    </Janela>
  );
}
