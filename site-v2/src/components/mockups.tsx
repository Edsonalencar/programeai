import type { ReactNode } from "react";
import { Check, MapPin, Search, Star } from "lucide-react";
import { IconeWhatsapp } from "@/components/marca";

/*
  Mockups montados só com div e Tailwind, sem uma única imagem.
  Vantagem: nítido em qualquer tela, pesa zero no carregamento, e dá pra mostrar
  produto antes de ter print de cliente pra publicar.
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
        <div className="flex-1 truncate rounded-full bg-white px-3 py-1 font-mono text-[0.68rem] text-muted">
          {url}
        </div>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

/** Moldura de celular, versão clara. */
function Telefone({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="mx-auto w-[280px] overflow-hidden rounded-[2rem] border border-line bg-white p-2 shadow-[0_40px_80px_-40px_rgba(11,18,32,0.32)]">
      <div className="overflow-hidden rounded-[1.6rem] bg-mist">
        <div className="flex items-center gap-2.5 border-b border-line bg-white px-4 py-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-soft text-teal">
            <IconeWhatsapp className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <div className="truncate text-[0.78rem] font-semibold">{titulo}</div>
            <div className="font-mono text-[0.6rem] text-muted">online</div>
          </div>
        </div>
        <div className="space-y-2 p-3">{children}</div>
      </div>
    </div>
  );
}

/** Busca no Google com a clínica no topo do resultado local. */
export function MockupBusca() {
  return (
    <Janela url="google.com/search">
      <div className="flex items-center gap-2 rounded-full border border-line px-3 py-2">
        <Search className="h-3.5 w-3.5 text-muted" strokeWidth={2} />
        {/* consulta genérica de propósito: o site é institucional, não de nicho */}
        <span className="text-[0.8rem] text-muted">seu serviço em Mossoró</span>
      </div>

      <div className="mt-4 rounded-xl border border-teal/30 bg-teal-soft/30 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[0.9rem] font-semibold">Seu negócio aqui</div>
            <div className="mt-0.5 flex items-center gap-1 text-[0.72rem] text-muted">
              <MapPin className="h-3 w-3" strokeWidth={2} />
              Centro, Mossoró/RN · aberto agora
            </div>
          </div>
          <span className="rounded-full bg-teal px-2 py-0.5 font-mono text-[0.6rem] text-white">
            1º
          </span>
        </div>
        <div className="mt-3 flex items-center gap-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} className="h-3 w-3 fill-teal text-teal" />
          ))}
          <span className="ml-1 font-mono text-[0.65rem] text-muted">
            4,9 · 38 avaliações
          </span>
        </div>
        <div className="mt-3 flex gap-2">
          <span className="rounded-full bg-teal px-3 py-1 text-[0.68rem] font-medium text-white">
            Agendar
          </span>
          <span className="rounded-full border border-line bg-white px-3 py-1 text-[0.68rem] text-muted">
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

/** Lembrete automático de WhatsApp, o remédio contra horário perdido. */
export function MockupAgenda() {
  return (
    <Telefone titulo="Seu negócio · lembrete automático">
      <div className="max-w-[86%] rounded-2xl rounded-tl-sm border border-line bg-white px-3 py-2 text-[0.72rem] leading-snug">
        Oi, Marina. Seu atendimento é amanhã às 14h. Confirma sua presença?
      </div>
      <div className="flex gap-2 pl-1">
        <span className="rounded-full bg-teal px-3 py-1 text-[0.66rem] font-medium text-white">
          Confirmar
        </span>
        <span className="rounded-full border border-line bg-white px-3 py-1 text-[0.66rem] text-muted">
          Reagendar
        </span>
      </div>
      <div className="ml-auto flex max-w-[70%] items-center gap-1.5 rounded-2xl rounded-tr-sm bg-teal-soft px-3 py-2 text-[0.72rem] text-teal">
        Confirmado
        <Check className="h-3 w-3" strokeWidth={3} />
      </div>
      <div className="pt-1 text-center font-mono text-[0.6rem] tracking-[0.14em] text-muted uppercase">
        horário garantido
      </div>
    </Telefone>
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
      <div className="grid grid-cols-4 gap-2.5">
        {etapas.map((etapa) => (
          <div key={etapa.nome}>
            {/* rótulo em cima e contagem embaixo: em 4 colunas estreitas, lado a
                lado os textos se encostam e viram uma linha corrida */}
            <div className="font-mono text-[0.58rem] tracking-[0.08em] text-muted uppercase">
              {etapa.nome}
            </div>
            <div
              className={`font-display mt-0.5 text-[1.05rem] leading-none font-extrabold ${etapa.ativo ? "text-teal" : "text-muted"}`}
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

      <div className="mt-5 flex items-center justify-between rounded-xl border border-line bg-mist/60 px-4 py-3">
        <span className="font-mono text-[0.62rem] tracking-[0.12em] text-muted uppercase">
          nada mais se perde no WhatsApp
        </span>
        <span className="font-display text-[0.9rem] font-bold text-teal">
          R$ 28.400
        </span>
      </div>
    </Janela>
  );
}
