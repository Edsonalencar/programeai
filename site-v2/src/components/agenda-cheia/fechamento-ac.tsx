import Image from "next/image";
import Link from "next/link";
import { FormularioLead } from "@/components/formulario-lead";
import { Reveal } from "@/components/reveal";
import { IconeWhatsapp } from "@/components/marca";
import { passos } from "@/lib/agenda-cheia";
import { cta, rotas, site } from "@/lib/site";

/*
  O fim da página: quem constrói, como começa e a chamada final.

  A ordem não é acidental. A médica só decide depois de saber quem está do outro
  lado, então o rosto e a trajetória vêm antes do convite. Depois disso o convite
  é pequeno: uma conversa de quinze minutos, gratuita.
*/

export function QuemFazAc() {
  return (
    <section id="quem-faz" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-16">
          <Reveal>
            <div className="border-ac-linha overflow-hidden rounded-2xl border">
              <Image
                src="/edson-alencar.jpg"
                alt="Edson Cesar de Alencar, engenheiro de software responsável pelo Agenda Cheia"
                width={900}
                height={1200}
                sizes="(max-width: 1024px) 80vw, 320px"
                className="aspect-4/5 w-full object-cover object-[center_18%]"
              />
            </div>
          </Reveal>

          <Reveal atraso={0.1}>
            <div>
              <p className="text-ac-rotulo text-ac-champagne uppercase">
                Quem faz
              </p>
              <h2 className="font-editorial text-ac-h2 text-ac-marfim mt-5 text-balance">
                Você fala comigo, não com um atendente
              </h2>
              <p className="text-apoio text-ac-marfim/45 mt-3">
                Edson Cesar de Alencar · engenheiro de software
              </p>

              <p className="text-corpo text-ac-marfim/70 mt-7 max-w-[54ch] leading-[1.8] text-pretty">
                Passei os últimos cinco anos construindo software onde erro custa
                caro: sistema financeiro e sistema de saúde. Sou co-fundador
                técnico de um SaaS de gestão de clínica que está no ar há mais de
                três anos, usado hoje por 164 profissionais de saúde, com agenda,
                prontuário e dado sensível protegido por lei.
              </p>

              <p className="text-corpo text-ac-marfim/70 mt-5 max-w-[54ch] leading-[1.8] text-pretty">
                Ou seja: agendamento, ficha de paciente e privacidade de dado de
                saúde não são território novo pra mim. É o que eu faço todos os
                dias, e é por isso que o Agenda Cheia existe.
              </p>

              <ul className="border-ac-linha mt-9 space-y-3 border-t pt-7">
                {[
                  "Bacharel em Ciência da Computação pela UFERSA",
                  "Cinco anos construindo sistemas de alta criticidade em fintech e healthtech",
                  "Co-fundador técnico de um SaaS de saúde em produção desde 2022",
                  "Professor voluntário de desenvolvimento web na UFERSA",
                ].map((item) => (
                  <li key={item} className="text-corpo flex gap-3.5">
                    <span
                      aria-hidden="true"
                      className="bg-ac-champagne/70 mt-[0.7rem] h-1 w-1 shrink-0 rounded-full"
                    />
                    <span className="text-ac-marfim/75 leading-[1.7]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function PassosAc() {
  return (
    <section className="border-ac-linha/70 bg-ac-carvao/30 relative border-y py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div>
            <p className="text-ac-rotulo text-ac-champagne uppercase">
              Como começa
            </p>
            <h2 className="font-editorial text-ac-h2 text-ac-marfim mt-5 text-balance">
              Três passos, e o primeiro é só uma conversa
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {passos.map((passo, i) => (
            <Reveal key={passo.n} atraso={i * 0.08} deslocamento={16}>
              <div className="border-ac-linha bg-ac-espresso/50 h-full rounded-2xl border p-7">
                <span className="border-ac-champagne/40 text-ac-champagne font-mono text-rotulo flex h-10 w-10 items-center justify-center rounded-full border tracking-normal">
                  {passo.n}
                </span>
                <h3 className="font-editorial text-ac-h3 text-ac-marfim mt-6 text-balance">
                  {passo.titulo}
                </h3>
                <p className="text-corpo text-ac-marfim/60 mt-4 leading-[1.75] text-pretty">
                  {passo.texto}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContatoAc() {
  return (
    <section id="comecar" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,169,106,0.13)_0%,rgba(201,169,106,0)_68%)]"
      />

      {/*
        Mesma escolha da home: formulário primeiro, WhatsApp como atalho abaixo.
        Aqui pesa ainda mais, porque a médica costuma ler a página entre um
        atendimento e outro, quando não dá pra puxar conversa. Deixar o contato
        leva três campos e ela segue o dia.
      */}
      <div className="relative mx-auto max-w-2xl px-6">
        <Reveal>
          <div>
            <div className="text-center">
              <p className="text-ac-rotulo text-ac-champagne uppercase">
                Vamos conversar
              </p>
              <h2 className="font-editorial text-ac-h2 text-ac-marfim mt-5 text-balance">
                Quantas faltas a sua clínica teve no último mês?
              </h2>
              <p className="text-lead text-ac-marfim/65 mx-auto mt-7 max-w-[46ch] leading-[1.7] text-pretty">
                Se você não sabe a resposta, essa já é a primeira coisa que vale
                descobrir. São quinze minutos, é gratuito e você não sai de lá
                com proposta na mão se não quiser.
              </p>
            </div>

            <div className="mt-11">
              <FormularioLead origem="agenda-cheia" />
            </div>

            <div className="mt-8 text-center">
              <p className="text-apoio text-ac-marfim/55">
                Prefere falar agora?{" "}
                <a
                  href={cta.agendaCheia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ac-champagne hover:text-ac-champagne-claro inline-flex items-center gap-1.5 font-medium transition-colors"
                >
                  <IconeWhatsapp className="h-4 w-4" />
                  Chamar no WhatsApp
                </a>
              </p>
              <div className="text-apoio text-ac-marfim/45 mt-5 flex flex-wrap justify-center gap-x-7 gap-y-2 font-mono">
                <a
                  href={`mailto:${site.email}`}
                  className="hover:text-ac-champagne transition-colors"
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

export function FooterAc() {
  return (
    <footer className="border-ac-linha/70 border-t py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <span className="font-editorial text-ac-marfim block text-lg leading-none">
            Agenda <span className="text-ac-champagne">Cheia</span>
          </span>
          <p className="text-apoio text-ac-marfim/40 mt-2">
            Presença e sistema para clínicas de medicina estética
          </p>
        </div>

        {/* O endosso fecha a página: quem entrega é a ProgrameAi, e o link leva
            pra casa da marca-mãe. */}
        <Link
          href={rotas.home}
          className="text-apoio text-ac-marfim/45 hover:text-ac-champagne transition-colors"
        >
          por ProgrameAi · programeai.com.br
        </Link>
      </div>
    </footer>
  );
}
