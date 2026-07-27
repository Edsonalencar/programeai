import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { rotas } from "@/lib/site";

/*
  A porta pras duas páginas de produto. É aqui que o site institucional deixa de
  falar com "qualquer negócio" e entrega o visitante à oferta empacotada do
  público dele.

  Cada cartão veste o mundo visual do seu produto: o Agenda Cheia entra escuro,
  com dourado e serifado editorial, e o CRM fica no branco e teal da marca-mãe. O
  contraste entre os dois é intencional. Quem clica já sabe pra onde vai, e a
  médica reconhece que aquela página é pra ela antes de ler uma palavra.

  Nicho é produto, não posicionamento: nenhuma palavra de segmento vaza daqui
  pro resto da home. Regra em CLAUDE.md.
*/

const cartoes = [
  {
    href: rotas.agendaCheia,
    publico: "para clínicas de medicina estética",
    nome: "Agenda Cheia",
    endosso: "por ProgrameAi",
    titulo: "Agenda cheia e cadeira que não fica vazia por falta",
    texto:
      "Presença que faz a paciente encontrar a clínica, agendamento que ela resolve sozinha e lembrete automático contra a falta. Com o cuidado que dado de paciente exige.",
    itens: [
      "Paciente marca sozinha, a qualquer hora",
      "Lembrete de WhatsApp contra a falta",
      "Ficha, evolução e antes/depois com privacidade",
    ],
    acao: "Ver o Agenda Cheia",
  },
  {
    href: rotas.crm,
    publico: "para agências e prestadores de serviço",
    nome: "ProgrameAi CRM",
    titulo: "Do primeiro contato ao último boleto, num só sistema",
    texto:
      "Cliente, funil, proposta, projeto e financeiro conversando entre si. Nenhuma venda esfriando sem ninguém ver, nenhuma mensalidade vencendo em silêncio.",
    itens: [
      "Funil visual, com o negócio que esfriou sinalizado",
      "Venda ganha abre o projeto sozinha",
      "Mensalidade gerada e atraso apontado no automático",
    ],
    acao: "Ver o ProgrameAi CRM",
  },
] as const;

export function ProdutosSection() {
  return (
    <section id="produtos" className="relative bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div>
            <p className="font-mono text-rotulo text-teal uppercase">Produtos</p>
            <h2 className="font-display text-h2 mt-4 font-extrabold text-balance">
              Duas soluções já prontas, para dois tipos de negócio
            </h2>
            <p className="text-lead mt-5 text-muted text-pretty">
              Quando a dor se repete, ela deixa de ser projeto e vira produto.
              Escopo definido, prazo curto e um caminho já percorrido antes.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {/*
            Cartão do Agenda Cheia. Usa os tokens `ac-*` da sub-marca, então o
            dourado e a serifa só existem dentro dele. `data-marca` liga a
            seleção de texto e o anel de foco em champagne, como na página.
          */}
          <Reveal className="min-w-0" deslocamento={20}>
            <Link
              href={cartoes[0].href}
              data-marca="agenda-cheia"
              className="group bg-ac-espresso relative flex h-full flex-col overflow-hidden rounded-3xl p-8 transition-shadow duration-300 hover:shadow-[0_30px_70px_-40px_rgba(20,17,15,0.7)] sm:p-10"
            >
              {/* brilho quente no canto, o "fio dourado" do design-guide da sub-marca */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(201,169,106,0.28)_0%,rgba(201,169,106,0)_70%)]"
              />
              <span
                aria-hidden="true"
                className="bg-ac-champagne/40 pointer-events-none absolute inset-x-0 top-0 h-px"
              />

              <p className="text-ac-rotulo text-ac-champagne relative uppercase">
                {cartoes[0].publico}
              </p>

              <div className="relative mt-6 flex items-baseline gap-3">
                <span className="font-editorial text-ac-h3 text-ac-marfim">
                  {cartoes[0].nome}
                </span>
                <span className="text-apoio text-ac-marfim/45">
                  {cartoes[0].endosso}
                </span>
              </div>

              <h3 className="font-editorial text-ac-h3 text-ac-marfim mt-5 text-balance">
                {cartoes[0].titulo}
              </h3>

              <p className="text-corpo text-ac-marfim/70 relative mt-5 max-w-[46ch] leading-[1.75] text-pretty">
                {cartoes[0].texto}
              </p>

              <ul className="border-ac-linha relative mt-8 space-y-3 border-t pt-7">
                {cartoes[0].itens.map((item) => (
                  <li key={item} className="text-corpo flex gap-3">
                    <span
                      aria-hidden="true"
                      className="bg-ac-champagne mt-[0.62rem] h-1.5 w-1.5 shrink-0 rounded-full"
                    />
                    <span className="text-ac-marfim/85">{item}</span>
                  </li>
                ))}
              </ul>

              {/* mt-auto: em duas colunas, os títulos quebram em alturas
                  diferentes e sem isso as duas setas ficam desalinhadas */}
              <span className="text-corpo text-ac-champagne relative mt-auto inline-flex items-center gap-2 pt-9 font-medium">
                {cartoes[0].acao}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </span>
            </Link>
          </Reveal>

          {/* Cartão do CRM. Mundo da marca-mãe: branco, teal e a sans do site. */}
          <Reveal className="min-w-0" atraso={0.1} deslocamento={20}>
            <Link
              href={cartoes[1].href}
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white p-8 transition-all duration-300 hover:border-teal/40 hover:shadow-[0_30px_70px_-40px_rgba(11,18,32,0.35)] sm:p-10"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(14,124,123,0.12)_0%,rgba(14,124,123,0)_70%)]"
              />

              <p className="font-mono text-rotulo relative text-teal uppercase">
                {cartoes[1].publico}
              </p>

              <div className="relative mt-6">
                <span className="font-display text-ac-h3 font-extrabold tracking-[-0.03em]">
                  Programe<span className="text-teal">Ai</span>{" "}
                  <span className="font-mono text-lead align-middle tracking-normal text-muted">
                    CRM
                  </span>
                </span>
              </div>

              <h3 className="font-display text-h3 mt-5 font-extrabold text-balance">
                {cartoes[1].titulo}
              </h3>

              <p className="text-corpo relative mt-5 max-w-[46ch] text-muted text-pretty">
                {cartoes[1].texto}
              </p>

              <ul className="relative mt-8 space-y-3 border-t border-line pt-7">
                {cartoes[1].itens.map((item) => (
                  <li key={item} className="text-corpo flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.62rem] h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                    />
                    <span className="text-ink/85">{item}</span>
                  </li>
                ))}
              </ul>

              <span className="text-corpo relative mt-auto inline-flex items-center gap-2 pt-9 font-medium text-teal">
                {cartoes[1].acao}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
