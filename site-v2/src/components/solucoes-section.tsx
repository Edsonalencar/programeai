import { Reveal } from "@/components/reveal";
import { Botao } from "@/components/ui/botao";
import { MockupAgenda, MockupBusca, MockupCrm } from "@/components/mockups";
import { cta } from "@/lib/site";
import type { ReactNode } from "react";

/*
  Cada bloco lidera pelo resultado, na linguagem do cliente. A engenharia entra
  no último item da lista, como razão pra acreditar, nunca como manchete.
  Regra em _memoria/preferencias.md.

  A ordem espelha o que a ProgrameAi é: sites, sistemas e automações. Nenhum
  bloco fala de um segmento específico. Oferta de nicho (clínica de estética,
  por exemplo) é produto e ganha landing page própria, não o site institucional.
*/
const blocos: {
  n: string;
  rotulo: string;
  titulo: string;
  texto: string;
  itens: string[];
  link: string;
  mockup: ReactNode;
}[] = [
  {
    n: "01",
    rotulo: "Sites e presença",
    titulo: "Ser a primeira opção de quem já está procurando",
    texto:
      "Site, perfil no Google e link na bio trabalhando juntos, pra quem busca pelo que você faz na sua região encontrar você antes de encontrar o concorrente.",
    itens: [
      "Site que carrega rápido e converte visita em conversa",
      "Perfil no Google configurado pra aparecer na busca local",
      "Estrutura e conteúdo pensados pra ranquear, não só pra existir",
    ],
    link: cta.site,
    mockup: <MockupBusca />,
  },
  {
    n: "02",
    rotulo: "Sistemas sob medida",
    titulo: "Nunca mais perder cliente numa planilha solta",
    texto:
      "Um sistema feito pro seu processo, não um SaaS genérico onde você se adapta. Cliente, funil, histórico e financeiro num lugar só, do primeiro contato ao pagamento.",
    itens: [
      "Funil visual: você vê onde cada negócio parou",
      "Histórico completo, sem depender da memória de ninguém",
      "Arquitetura pensada pra crescer, com o código sendo seu no fim",
    ],
    link: cta.sistema,
    mockup: <MockupCrm />,
  },
  {
    n: "03",
    rotulo: "Automações",
    titulo: "Atendimento que não depende de você estar disponível",
    texto:
      "Agendamento que o cliente resolve sozinho e mensagem automática no WhatsApp que confirma, lembra e responde. Menos horário perdido, menos conversa manual, mais tempo pro trabalho que fatura.",
    itens: [
      "O cliente marca sozinho, a qualquer hora do dia",
      "Confirmação e lembrete automáticos contra a falta",
      "Tarefa repetitiva sai das suas costas e vira processo",
    ],
    link: cta.automacao,
    mockup: <MockupAgenda />,
  },
];

export function SolucoesSection() {
  return (
    <section id="solucoes" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div>
            <p className="font-mono text-rotulo text-teal uppercase">
              Soluções
            </p>
            <h2 className="font-display text-h2 mt-4 font-extrabold text-balance">
              O que a ProgrameAi constrói pro seu negócio
            </h2>
            <p className="text-lead mt-5 text-muted text-pretty">
              Três frentes que funcionam melhor juntas: ser encontrado por quem
              procura, organizar a operação por dentro e tirar o trabalho
              repetitivo das suas costas.
            </p>
          </div>
        </Reveal>

        <div className="mt-20 space-y-24 sm:space-y-32">
          {blocos.map((bloco, i) => (
            <div
              key={bloco.n}
              className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16"
            >
              {/* min-w-0 nos dois filhos do grid: sem isso o min-content do
                  mockup vira o piso da coluna de texto e estoura em tela estreita */}
              <Reveal
                className={`min-w-0 ${i % 2 === 1 ? "lg:order-2" : ""}`}
                deslocamento={20}
              >
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-rotulo tracking-normal text-muted">
                      {bloco.n}
                    </span>
                    <span className="font-mono text-rotulo text-teal uppercase">
                      {bloco.rotulo}
                    </span>
                  </div>

                  <h3 className="font-display text-h3 mt-4 font-extrabold text-balance">
                    {bloco.titulo}
                  </h3>

                  <p className="text-corpo mt-5 max-w-[52ch] text-muted text-pretty">
                    {bloco.texto}
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-line pt-7">
                    {bloco.itens.map((item) => (
                      <li key={item} className="text-corpo flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-[0.62rem] h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                        />
                        <span className="text-ink/85">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <Botao
                    href={bloco.link}
                    variante="fantasma"
                    className="mt-8"
                  >
                    Descobrir se é pro meu caso
                  </Botao>
                </div>
              </Reveal>

              <Reveal
                className={`min-w-0 ${i % 2 === 1 ? "lg:order-1" : ""}`}
                atraso={0.1}
                deslocamento={24}
              >
                {bloco.mockup}
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
