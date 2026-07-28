import { Check } from "lucide-react";
import { MalhaNeural } from "@/components/malha-neural";
import { IconeWhatsapp } from "@/components/marca";
import { Reveal } from "@/components/reveal";
import { Botao } from "@/components/ui/botao";
import { assinatura, diferenciais, seguranca, stack } from "@/lib/crm";
import { apps, cta, site } from "@/lib/site";

/*
  A parte de baixo da página: por que é bem-feito, o que sustenta por dentro e
  como se assina.

  A ordem obedece a regra da casa: resultado primeiro, engenharia como prova. Por
  isso segurança e tecnologia só aparecem aqui, depois de a página já ter dito o
  que o sistema resolve. Quem chegou até este ponto está decidindo se confia.
*/

export function DiferenciaisCrm() {
  return (
    <section className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div>
            <p className="font-mono text-rotulo text-teal uppercase">
              Por que é diferente
            </p>
            <h2 className="font-display text-h2 mt-4 font-extrabold text-balance">
              O que um CRM genérico não faz pela sua agência
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {diferenciais.map((item, i) => (
            <Reveal key={item.titulo} atraso={i * 0.06} deslocamento={16}>
              <div className="h-full rounded-2xl border border-line bg-mist/50 p-6">
                <h3 className="font-display text-lead font-bold text-balance">
                  {item.titulo}
                </h3>
                <p className="text-apoio mt-3 leading-[1.7] text-muted text-pretty">
                  {item.texto}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SegurancaCrm() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-white sm:py-32">
      <MalhaNeural
        className="absolute inset-0"
        densidade={1.6}
        intensidade={1.1}
        tema="escuro"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(11,18,32,0.7)_0%,rgba(11,18,32,0.95)_70%)]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <Reveal className="min-w-0">
            <div>
              <p className="font-mono text-rotulo text-teal-soft uppercase">
                Por baixo do capô
              </p>
              <h2 className="font-display text-h2 mt-4 font-extrabold text-balance">
                O dado da sua carteira de clientes não é lugar pra amadorismo
              </h2>
              {/* texto claro sobre escuro perde peso aparente: leading e tracking
                  mais soltos que o token compensam isso */}
              <p className="text-corpo mt-6 max-w-[52ch] leading-[1.75] tracking-[0.01em] text-white/80 text-pretty">
                Contato, proposta e histórico de negociação são o ativo mais
                sensível de uma agência. Quem construiu este sistema passou cinco
                anos em fintech e healthtech, onde falha de acesso não é
                inconveniente, é incidente. O rigor é o mesmo aqui.
              </p>

              <p className="font-mono text-rotulo mt-8 text-teal-soft/70 uppercase">
                o que já vem ligado
              </p>

              <ul className="mt-5 space-y-3 border-t border-white/10 pt-6">
                {seguranca.map((item) => (
                  <li key={item} className="text-corpo flex gap-3 leading-[1.7]">
                    <span
                      aria-hidden="true"
                      className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-teal-soft"
                    />
                    <span className="text-white/75">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className="min-w-0" atraso={0.1}>
            <div className="space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/3 p-6 backdrop-blur-sm">
                <p className="font-mono text-rotulo text-teal-soft/70 uppercase">
                  construído com
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {stack.map((item) => (
                    <li
                      key={item}
                      className="font-mono text-apoio rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-white/75"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-apoio mt-5 leading-[1.7] text-white/60 text-pretty">
                  Tecnologia madura e de mercado, escolhida pra durar e pra ser
                  mantida por qualquer time competente. Nada de framework exótico
                  que amarra você a um fornecedor só.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/3 p-6 backdrop-blur-sm">
                <h3 className="font-display text-lead font-bold text-balance">
                  Instância dedicada, banco só seu
                </h3>
                <p className="text-apoio mt-3 leading-[1.7] text-white/65 text-pretty">
                  A sua agência roda em uma instalação própria do sistema. Os seus
                  clientes, propostas e contratos não dividem banco de dados com
                  os de mais ninguém.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/3 p-6 backdrop-blur-sm">
                <h3 className="font-display text-lead font-bold text-balance">
                  Você fala com quem escreveu o código
                </h3>
                <p className="text-apoio mt-3 leading-[1.7] text-white/65 text-pretty">
                  Sem atendente repassando recado e sem fila de ticket. Pedido de
                  ajuste vai direto pra quem entende o sistema por dentro.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function PlanoCrm() {
  return (
    <section
      id="assinatura"
      className="relative overflow-hidden bg-mist py-24 sm:py-32"
    >
      <MalhaNeural className="absolute inset-0" densidade={1.5} intensidade={0.65} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(245,246,248,0.92)_0%,rgba(245,246,248,0.6)_70%,rgba(245,246,248,0)_100%)]" />

      <div className="relative mx-auto max-w-4xl px-6">
        <Reveal className="text-center">
          <div>
            <p className="font-mono text-rotulo text-teal uppercase">
              Assinatura
            </p>
            <h2 className="font-display text-h2 mt-4 font-extrabold text-balance">
              Uma mensalidade, o sistema inteiro funcionando
            </h2>
            <p className="text-lead mx-auto mt-5 max-w-[52ch] text-muted text-pretty">
              Sem taxa de licença por módulo e sem cobrança por funcionalidade
              destravada. Você assina, a gente implanta e o sistema entra no ar
              com os seus dados dentro.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-12" atraso={0.1} deslocamento={20}>
          <div className="rounded-3xl border border-line bg-white p-8 sm:p-10">
            <ul className="grid gap-4 sm:grid-cols-2">
              {assinatura.map((item) => (
                <li key={item} className="text-corpo flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-soft text-teal"
                  >
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span className="leading-[1.65] text-ink/85">{item}</span>
                </li>
              ))}
            </ul>

            {/*
              Nenhum valor na página, e isso é decisão comercial, não descuido: o
              preço nasce depois do diagnóstico, quando já se sabe o tamanho da
              operação. Regra em ../../_memoria/oferta-clinica-estetica.md e
              ../../_memoria/principios-comerciais.md.
            */}
            <div className="mt-9 border-t border-line pt-8 text-center">
              <p className="text-corpo mx-auto max-w-[48ch] text-muted text-pretty">
                O valor da mensalidade sai na conversa, depois de entender o
                tamanho da sua operação e quantos contratos você gerencia. A
                conversa é gratuita e não tem compromisso.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Botao href={cta.crm} tamanho="lg">
                  <IconeWhatsapp className="h-4.5 w-4.5" />
                  Quero assinar
                </Botao>
                <Botao
                  href={cta.crmDemonstracao}
                  variante="fantasma"
                  tamanho="lg"
                >
                  Ver antes de decidir
                </Botao>
              </div>
              {/* quem já assina não precisa passar pelo WhatsApp pra entrar no
                  sistema. O acesso fica discreto, como convém a um link que não
                  serve pra converter ninguém */}
              <p className="text-apoio mt-8 text-muted">
                Já assina?{" "}
                <a
                  href={apps.crmLogin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-teal transition-colors hover:text-teal-dark"
                >
                  Entrar no sistema
                </a>
              </p>

              <div className="font-mono text-apoio mt-6 flex flex-wrap justify-center gap-x-7 gap-y-2 text-muted">
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-teal"
                >
                  {site.email}
                </a>
                <span>{site.telefone}</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
