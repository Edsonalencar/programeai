import { BrilhoHero } from "@/components/brilho-hero";
import { MalhaNeural } from "@/components/malha-neural";
import { Reveal } from "@/components/reveal";
import { IconeWhatsapp } from "@/components/marca";
import { Botao } from "@/components/ui/botao";
import { cta } from "@/lib/site";

/*
  Prova de capacidade, não de nicho. Métrica de segmento específico (número de
  usuários de um cliente, domínio de atuação) não entra aqui: isso pertence ao
  bloco de perfil pessoal, ou à landing page do produto daquele segmento.
*/
const provas = [
  { n: "5+", r: "anos de engenharia de software" },
  { n: "20", r: "projetos entregues no mercado" },
  { n: "3+", r: "anos de SaaS em produção" },
  { n: "100%", r: "do código-fonte cedido a você" },
];

export function HeroSection() {
  return (
    <section
      id="topo"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden"
    >
      {/*
        Fundo em quatro camadas, de baixo pra cima:
        1. shader de luz, bem discreto
        2. malha de nós esparsa
        3. vinheta branca central, que abre respiro atrás do texto
        4. fades no topo e na base, pra emendar no header e na próxima seção sem costura
      */}
      <div className="pointer-events-none absolute inset-0">
        <BrilhoHero className="absolute inset-0 h-full w-full opacity-90" />
        <MalhaNeural
          className="absolute inset-0"
          densidade={1.05}
          intensidade={1.15}
        />
        {/* vinheta menor e mais concentrada: limpa o fundo do texto e deixa a
            malha aparecer no resto da tela, em vez de apagar tudo */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_46%_40%_at_50%_42%,#ffffff_0%,rgba(255,255,255,0.9)_42%,rgba(255,255,255,0.45)_68%,rgba(255,255,255,0)_88%)]" />
        <div className="absolute inset-x-0 top-0 h-20 bg-linear-to-b from-white to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-linear-to-b from-transparent to-white" />
      </div>

      <div className="relative mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 py-20 text-center">
        <Reveal>
          <p className="font-mono text-[0.66rem] tracking-[0.2em] text-teal uppercase sm:text-[0.7rem] sm:tracking-[0.22em]">
            <span aria-hidden="true">&gt;_</span> software sob medida
            {/* a localização é reforço de busca local, não precisa brigar por espaço no celular */}
            <span className="hidden sm:inline"> · Mossoró/RN e remoto</span>
          </p>
        </Reveal>

        <Reveal atraso={0.08}>
          <h1 className="font-display mt-6 text-[clamp(2.4rem,6.2vw,4.2rem)] leading-[1.02] font-extrabold tracking-[-0.03em] text-balance">
            Software sério que vira
            <br />
            <span className="text-teal">resultado pro seu negócio.</span>
          </h1>
        </Reveal>

        <Reveal atraso={0.16}>
          <p className="mx-auto mt-7 max-w-[54ch] text-[1.05rem] leading-relaxed text-muted">
            Sites, sistemas e automações que trazem cliente, organizam a operação
            e não caem quando você mais precisa. Atrás disso tem cinco anos
            construindo software de produção, não um freela que some depois de
            entregar.
          </p>
        </Reveal>

        <Reveal atraso={0.24}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Botao href={cta.diagnostico} tamanho="lg">
              <IconeWhatsapp className="h-4.5 w-4.5" />
              Diagnóstico gratuito
            </Botao>
            <Botao href="#solucoes" variante="fantasma" tamanho="lg">
              Ver soluções
            </Botao>
          </div>
        </Reveal>

        {/* absoluto pra não roubar espaço da centralização vertical do bloco de texto */}
        <Reveal
          atraso={0.4}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block"
        >
          <a
            href="#solucoes"
            className="group flex flex-col items-center gap-3"
            aria-label="Ir para as soluções"
          >
            <span className="font-mono text-[0.6rem] tracking-[0.24em] text-muted uppercase">
              role pra ver
            </span>
            <span className="h-10 w-px bg-linear-to-b from-line to-transparent transition-all duration-300 group-hover:h-14 group-hover:from-teal" />
          </a>
        </Reveal>
      </div>

      {/* Faixa de prova, ainda dentro do hero: autoridade antes do primeiro scroll. */}
      <div className="relative border-t border-line/70 bg-white/60 backdrop-blur-sm">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-7 px-6 py-8 md:grid-cols-4">
          {provas.map((prova, i) => (
            <Reveal key={prova.r} atraso={i * 0.06} deslocamento={10}>
              <div>
                <div className="font-display text-xl font-extrabold tracking-[-0.02em]">
                  {prova.n}
                </div>
                <div className="mt-1 text-sm text-muted">{prova.r}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
