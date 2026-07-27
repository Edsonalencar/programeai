import { Reveal } from "@/components/reveal";
import { Botao } from "@/components/ui/botao";
import { IconeWhatsapp } from "@/components/marca";
import { MockupAgendaAc } from "@/components/agenda-cheia/mockups-ac";
import { provas } from "@/lib/agenda-cheia";
import { cta } from "@/lib/site";

/*
  Abertura do Agenda Cheia. O luxo aqui vem da contenção: preto-espresso, um fio
  de champagne, título serifado grande e muito respiro em volta. Nenhum gradiente
  berrante e nenhum efeito gratuito, como manda o design-guide da sub-marca.

  O título lidera pelo resultado, na linguagem da médica. Nada de "sistema de
  agendamento com arquitetura X": isso é o motivo, e o motivo aparece depois.
*/
export function HeroAc() {
  return (
    <section id="topo" className="relative overflow-hidden">
      {/* brilho quente de canto, o único efeito de fundo da página */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-12%] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(201,169,106,0.16)_0%,rgba(201,169,106,0)_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-18rem] left-[-10%] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(201,169,106,0.08)_0%,rgba(201,169,106,0)_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-16 sm:pt-28">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-20">
          <div className="min-w-0">
            <Reveal>
              <p className="text-ac-rotulo text-ac-champagne uppercase">
                para clínicas de medicina estética
              </p>
            </Reveal>

            <Reveal atraso={0.08}>
              <h1 className="font-editorial text-ac-h1 text-ac-marfim mt-7 text-balance">
                Agenda cheia.
                <br />
                <span className="text-ac-champagne">
                  Cadeira que não fica vazia.
                </span>
              </h1>
            </Reveal>

            <Reveal atraso={0.16}>
              <p className="text-lead text-ac-marfim/70 mt-8 max-w-[52ch] leading-[1.7] text-pretty">
                A paciente encontra a sua clínica, marca sozinha e recebe o
                lembrete que evita a falta. A ficha e as fotos dela ficam
                guardadas com o cuidado que dado de saúde exige, e não na galeria
                do celular.
              </p>
            </Reveal>

            <Reveal atraso={0.24}>
              <div className="mt-11 flex flex-wrap items-center gap-3">
                <Botao href={cta.agendaCheia} variante="champagne" tamanho="lg">
                  <IconeWhatsapp className="h-4.5 w-4.5" />
                  Diagnóstico gratuito
                </Botao>
                <a
                  href="#como-funciona"
                  className="text-corpo border-ac-linha text-ac-marfim/80 hover:border-ac-champagne/60 hover:text-ac-marfim inline-flex items-center justify-center rounded-full border px-7 py-3.5 font-medium transition-colors"
                >
                  Ver como funciona
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal className="min-w-0" atraso={0.32} deslocamento={24}>
            <MockupAgendaAc />
          </Reveal>
        </div>
      </div>

      {/*
        Faixa de prova ainda na primeira tela. São números da minha experiência,
        não resultado prometido pra clínica nenhuma: prometer aumento de
        faturamento aqui seria promessa vazia e, num contexto médico, problema.
      */}
      <div className="border-ac-linha/70 bg-ac-carvao/40 relative border-y">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-7 px-6 py-9 md:grid-cols-4">
          {provas.map((prova, i) => (
            <Reveal key={prova.r} atraso={i * 0.06} deslocamento={10}>
              <div>
                <div className="font-editorial text-ac-champagne text-3xl leading-none">
                  {prova.n}
                </div>
                <div className="text-apoio text-ac-marfim/55 mt-2 leading-[1.6] text-pretty">
                  {prova.r}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
