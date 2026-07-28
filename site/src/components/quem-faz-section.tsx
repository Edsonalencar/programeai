import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { MalhaNeural } from "@/components/malha-neural";
import { Botao } from "@/components/ui/botao";
import { cta, site } from "@/lib/site";

/*
  Única seção escura do site. Serve dois propósitos: quebrar o ritmo claro na
  metade da página e dar peso ao bloco de autoridade, que é onde a decisão de
  confiar acontece. Dados vindos de _memoria/empresa.md.

  É aqui, e só aqui, que domínio de atuação aparece. Fintech, healthtech e
  sistema de saúde pública entram como prova de que o profissional lida com
  software de peso, não como recorte de mercado da empresa.
*/

const credenciais = [
  "Sistema financeiro de alta criticidade transacional, com milhares de transações recorrentes",
  "SaaS de saúde em produção há mais de três anos, do qual sou co-fundador técnico",
  "Sistemas de saúde pública usados por profissionais em vários estados",
  "Bacharel em Ciência da Computação pela UFERSA e professor voluntário de desenvolvimento web",
];

const diferenciais = [
  {
    titulo: "Você fala com quem constrói",
    texto:
      "Sem atendente no meio repassando recado. Quem entende o seu problema é quem escreve o código.",
  },
  {
    titulo: "Software de peso é o meu dia a dia",
    texto:
      "Sistema que move dinheiro e sistema que cuida de gente não perdoam descuido. Seu projeto herda o rigor que isso exige.",
  },
  {
    titulo: "Dado sensível tratado como tal",
    texto:
      "Autenticação séria, controle de acesso e LGPD na prática, não como cláusula de contrato.",
  },
  {
    titulo: "Não desaparece depois da entrega",
    texto:
      "O acompanhamento mensal existe pra isso. Quem confia a reputação a alguém não pode ficar na mão.",
  },
];

export function QuemFazSection() {
  return (
    <section
      id="quem-faz"
      className="relative overflow-hidden bg-ink py-24 text-white sm:py-32"
    >
      {/* mesma malha do hero, calibrada pra fundo escuro */}
      <MalhaNeural
        className="absolute inset-0"
        densidade={1.6}
        intensidade={1.15}
        tema="escuro"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(11,18,32,0.7)_0%,rgba(11,18,32,0.95)_70%)]" />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* retrato e texto lado a lado; os cartões vêm depois, em largura cheia,
            pra nenhuma das colunas ficar com um vazio comprido embaixo */}
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-16">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-white/10 ring-1 ring-white/5">
              <Image
                src="/edson-alencar.jpg"
                alt="Edson Cesar de Alencar, engenheiro de software e fundador da ProgrameAi"
                width={900}
                height={1200}
                sizes="(max-width: 1024px) 90vw, 340px"
                className="aspect-4/5 w-full object-cover object-[center_18%]"
              />
            </div>
          </Reveal>

          <Reveal atraso={0.1}>
            <div>
              <p className="font-mono text-rotulo text-teal-soft uppercase">
                Quem faz
              </p>
              <h2 className="font-display text-h2 mt-4 font-extrabold text-balance">
                Tecnologia com dono, não com atendente
              </h2>
              <p className="font-mono text-apoio mt-3 text-teal-soft/80">
                {/* as barras são decoração de "comentário de código", não um comentário JSX */}
                {"// Edson Cesar de Alencar · fundador da ProgrameAi"}
              </p>

              {/* texto claro sobre escuro perde peso aparente: leading e tracking
                  um pouco mais soltos que o token compensam isso */}
              <p className="text-corpo mt-6 max-w-[58ch] leading-[1.75] tracking-[0.01em] text-white/80 text-pretty">
                Passei cinco anos em fintech e healthtech, construindo sistemas
                onde erro não é bug: é dinheiro perdido, dado sensível exposto,
                atendimento que não acontece. Trabalho com arquitetura sólida
                porque já vi de perto o custo de não ter. Você não precisa
                entender nada disso, só precisa que funcione.
              </p>

              <p className="font-mono text-rotulo mt-8 text-teal-soft/70 uppercase">
                onde essa experiência foi construída
              </p>

              <ul className="mt-5 space-y-3 border-t border-white/10 pt-6">
                {credenciais.map((item) => (
                  <li key={item} className="text-corpo flex gap-3 leading-[1.7]">
                    <span
                      aria-hidden="true"
                      className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-teal-soft"
                    />
                    <span className="text-white/75">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap gap-3">
                <Botao href={cta.principal}>Falar direto comigo</Botao>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-apoio inline-flex items-center rounded-full border border-white/15 px-5 py-2.5 text-white/80 transition-colors hover:border-teal-soft hover:text-white"
                >
                  GitHub
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {diferenciais.map((item, i) => (
            <Reveal key={item.titulo} atraso={i * 0.07} deslocamento={18}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/3 p-6 backdrop-blur-sm">
                <h3 className="font-display text-lead font-bold text-balance">
                  {item.titulo}
                </h3>
                {/* 15px aqui é decisão de medida, não de timidez: em coluna de
                    ~270px, 17px daria 31 caracteres por linha e ficaria pior */}
                <p className="text-apoio mt-3 leading-[1.7] text-white/65 text-pretty">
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
