import { Reveal } from "@/components/reveal";
import { MockupLembreteAc } from "@/components/agenda-cheia/mockups-ac";
import { cuidados, degraus, dores } from "@/lib/agenda-cheia";

/*
  Corpo do Agenda Cheia: a dor, os três degraus da oferta e os cuidados que
  fazem essa oferta ser difícil de copiar.

  A régua tipográfica é a `ac-*`: serifado editorial nos títulos com espaçamento
  quase neutro, sans limpa no corpo e eyebrow em caixa alta bem espaçada. A régua
  da ProgrameAi (sans peso 800, tracking fechado) não aparece em lugar nenhum
  desta página.

  Nenhum preço aqui, e isso é decisão comercial: o valor nasce depois do
  diagnóstico. Ver ../../lib/agenda-cheia.ts.
*/

/** Fio dourado fino, o detalhe premium usado com parcimônia. */
function Fio() {
  return (
    <span
      aria-hidden="true"
      className="via-ac-champagne/50 block h-px w-16 bg-linear-to-r from-transparent to-transparent"
    />
  );
}

export function DoresAc() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div>
            <p className="text-ac-rotulo text-ac-champagne uppercase">
              O que custa caro
            </p>
            <h2 className="font-editorial text-ac-h2 text-ac-marfim mt-5 text-balance">
              Três coisas que a clínica paga sem colocar na planilha
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {dores.map((dor, i) => (
            <Reveal key={dor.titulo} atraso={i * 0.08} deslocamento={18}>
              <div className="border-ac-linha bg-ac-carvao/60 h-full rounded-2xl border p-7">
                <Fio />
                <h3 className="font-editorial text-ac-h3 text-ac-marfim mt-6 text-balance">
                  {dor.titulo}
                </h3>
                <p className="text-corpo text-ac-marfim/60 mt-4 leading-[1.75] text-pretty">
                  {dor.texto}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DegrausAc() {
  return (
    <section
      id="como-funciona"
      className="border-ac-linha/70 bg-ac-carvao/30 relative border-y py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div>
            <p className="text-ac-rotulo text-ac-champagne uppercase">
              Como funciona
            </p>
            <h2 className="font-editorial text-ac-h2 text-ac-marfim mt-5 text-balance">
              Três degraus, e você escolhe onde entrar
            </h2>
            <p className="text-lead text-ac-marfim/60 mt-6 leading-[1.7] text-pretty">
              Não é pacote fechado de agência que empurra tudo de uma vez. Se a
              sua clínica já tem presença, começamos pelo sistema. Se ainda não
              tem, o primeiro degrau resolve isso em uma semana.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 space-y-5">
          {degraus.map((degrau, i) => (
            <Reveal key={degrau.n} atraso={i * 0.06} deslocamento={18}>
              {/*
                O degrau do meio é o recomendado, e o destaque visual diz isso sem
                precisar de um selo "mais popular": borda em champagne e fundo um
                grau mais claro. Ancorar no do meio é regra comercial da casa.
              */}
              <article
                className={`grid gap-8 rounded-3xl border p-7 sm:p-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14 ${
                  degrau.destaque
                    ? "border-ac-champagne/35 bg-ac-carvao"
                    : "border-ac-linha bg-ac-carvao/45"
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-rotulo text-ac-marfim/35 tracking-normal">
                      {degrau.n}
                    </span>
                    <span className="text-ac-rotulo text-ac-champagne uppercase">
                      {degrau.nome}
                    </span>
                  </div>

                  <h3 className="font-editorial text-ac-h3 text-ac-marfim mt-5 text-balance">
                    {degrau.promessa}
                  </h3>

                  <p className="text-corpo text-ac-marfim/60 mt-5 max-w-[46ch] leading-[1.75] text-pretty">
                    {degrau.texto}
                  </p>

                  <p className="text-apoio text-ac-marfim/40 mt-6">
                    Prazo: {degrau.prazo}
                  </p>
                </div>

                <div className="min-w-0">
                  <p className="text-ac-rotulo text-ac-marfim/40 uppercase">
                    o que entra
                  </p>
                  <ul className="border-ac-linha mt-5 space-y-3 border-t pt-6">
                    {degrau.itens.map((item) => (
                      <li key={item} className="text-corpo flex gap-3.5">
                        <span
                          aria-hidden="true"
                          className="bg-ac-champagne/70 mt-[0.7rem] h-1 w-1 shrink-0 rounded-full"
                        />
                        <span className="text-ac-marfim/80 leading-[1.7]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * O lembrete anti-falta em detalhe. Ganha seção própria porque é o item que a
 * médica reconhece mais rápido como dinheiro de volta: cada falta evitada é um
 * procedimento que aconteceu.
 */
export function LembreteAc() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-20">
          <Reveal className="min-w-0">
            <div>
              <p className="text-ac-rotulo text-ac-champagne uppercase">
                Contra a falta
              </p>
              <h2 className="font-editorial text-ac-h2 text-ac-marfim mt-5 text-balance">
                A conversa que confirma o horário acontece sem você
              </h2>
              <p className="text-corpo text-ac-marfim/65 mt-7 max-w-[50ch] leading-[1.75] text-pretty">
                A mensagem sai no tempo certo, a paciente responde com um toque e
                a agenda se atualiza sozinha. Se ela precisar remarcar, remarca
                ali mesmo, e o horário volta a ficar disponível pra outra pessoa
                em vez de morrer vazio.
              </p>

              <ul className="border-ac-linha mt-9 space-y-3 border-t pt-7">
                {[
                  "Confirmação enviada antes da consulta, no automático",
                  "Remarcação resolvida pela própria paciente",
                  "Horário liberado volta pra agenda na hora",
                ].map((item) => (
                  <li key={item} className="text-corpo flex gap-3.5">
                    <span
                      aria-hidden="true"
                      className="bg-ac-champagne/70 mt-[0.7rem] h-1 w-1 shrink-0 rounded-full"
                    />
                    <span className="text-ac-marfim/80 leading-[1.7]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className="min-w-0" atraso={0.1} deslocamento={24}>
            <MockupLembreteAc />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function CuidadosAc() {
  return (
    <section
      id="cuidados"
      className="border-ac-linha/70 bg-ac-carvao/30 relative border-y py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div>
            <p className="text-ac-rotulo text-ac-champagne uppercase">
              Cuidados
            </p>
            <h2 className="font-editorial text-ac-h2 text-ac-marfim mt-5 text-balance">
              O que muda quando quem constrói entende de saúde
            </h2>
            <p className="text-lead text-ac-marfim/60 mt-6 leading-[1.7] text-pretty">
              Divulgação médica tem regra e dado de paciente tem lei. Não é
              detalhe que se resolve depois: é o que separa um site bonito de um
              site que não te coloca em risco.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 space-y-5">
          {cuidados.map((cuidado, i) => (
            <Reveal key={cuidado.titulo} atraso={i * 0.06} deslocamento={16}>
              <div className="border-ac-linha bg-ac-espresso/50 grid gap-6 rounded-2xl border p-7 sm:p-9 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
                <div>
                  <Fio />
                  <h3 className="font-editorial text-ac-h3 text-ac-marfim mt-6 text-balance">
                    {cuidado.titulo}
                  </h3>
                </div>
                <p className="text-corpo text-ac-marfim/65 leading-[1.8] text-pretty lg:self-center">
                  {cuidado.texto}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
