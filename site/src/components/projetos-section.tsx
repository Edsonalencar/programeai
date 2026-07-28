import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Tela } from "@/components/tela";
import { projetos } from "@/lib/projetos";

/*
  Portfólio. É a única parte do site que usa print de tela em vez de mockup de
  div, e por um motivo: aqui a imagem não ilustra uma ideia, ela prova que o
  sistema existe. A regra do mockup em div continua valendo pro resto.

  Prints vêm de dados de demonstração, sem nome, telefone ou documento de pessoa
  real. Ver o checklist em
  ../../identidade/projetos/dorado-da-sorte/apresentacao-portfolio.md.

  O rótulo de natureza (cliente, produto próprio, projeto pessoal) fica no card e
  não em letra miúda no fim: portfólio que embaralha entrega contratada com
  projeto de gaveta se desmonta na primeira pergunta da reunião.
*/

/** O primeiro projeto ocupa a largura toda. Os outros dividem a grade. */
const [destaque, ...demais] = projetos;

function Rotulo({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-rotulo rounded-full border border-line bg-white px-3 py-1 tracking-widest text-muted uppercase">
      {children}
    </span>
  );
}

function Chips({ stack }: { stack: string[] }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-2">
      {stack.map((item) => (
        <li
          key={item}
          className="font-mono text-apoio rounded-md bg-mist px-2.5 py-1 text-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function LinkExterno({
  href,
  rotulo,
}: {
  href: string;
  rotulo: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-mono text-apoio inline-flex items-center gap-1.5 text-teal transition-colors hover:text-teal-dark"
    >
      {rotulo}
      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
    </a>
  );
}

export function ProjetosSection() {
  return (
    <section id="projetos" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div>
            <p className="font-mono text-rotulo text-teal uppercase">Projetos</p>
            <h2 className="font-display text-h2 mt-4 font-extrabold text-balance">
              Sistema que já está rodando, não portfólio de conceito
            </h2>
            <p className="text-lead mt-5 text-muted text-pretty">
              Plataforma de cliente em produção, produto próprio no ar há anos e
              projeto onde eu testo o que ainda não é padrão de mercado. As telas
              abaixo são do sistema de verdade, com dados de demonstração.
            </p>
          </div>
        </Reveal>

        {/* Destaque: entrega de cliente em produção, o argumento mais forte. */}
        <Reveal className="mt-16" deslocamento={20}>
          <article className="grid items-center gap-10 rounded-3xl border border-line bg-mist/50 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <Rotulo>{destaque.natureza}</Rotulo>
                <span className="font-mono text-apoio text-muted">
                  {destaque.periodo}
                </span>
              </div>

              <h3 className="font-display text-h3 mt-5 font-extrabold text-balance">
                {destaque.nome}
              </h3>
              <p className="font-mono text-apoio mt-2 text-teal">
                {destaque.categoria}
              </p>

              <p className="text-corpo mt-5 max-w-[52ch] text-muted text-pretty">
                {destaque.resumo}
              </p>

              <ul className="mt-7 space-y-3 border-t border-line pt-7">
                {destaque.destaques.map((item) => (
                  <li key={item} className="text-corpo flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.62rem] h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                    />
                    <span className="text-ink/85">{item}</span>
                  </li>
                ))}
              </ul>

              <Chips stack={destaque.stack} />

              {destaque.externo && destaque.externoRotulo ? (
                <div className="mt-7">
                  <LinkExterno
                    href={destaque.externo}
                    rotulo={destaque.externoRotulo}
                  />
                </div>
              ) : null}
            </div>

            <div className="min-w-0">
              <Tela
                src={destaque.imagem}
                alt={destaque.alt}
                largura={destaque.largura}
                altura={destaque.altura}
                sizes="(max-width: 1024px) 90vw, 620px"
              />
            </div>
          </article>
        </Reveal>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {demais.map((projeto, i) => (
            <Reveal
              key={projeto.slug}
              className="min-w-0"
              atraso={i * 0.08}
              deslocamento={18}
            >
              <article className="flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition-shadow duration-300 hover:shadow-[0_30px_70px_-45px_rgba(11,18,32,0.3)]">
                <Tela
                  src={projeto.imagem}
                  alt={projeto.alt}
                  largura={projeto.largura}
                  altura={projeto.altura}
                  sizes="(max-width: 1024px) 88vw, 340px"
                />

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <Rotulo>{projeto.natureza}</Rotulo>
                </div>

                <h3 className="font-display text-subtitulo mt-4 font-extrabold text-balance">
                  {projeto.nome}
                </h3>
                <p className="font-mono text-apoio mt-1.5 text-teal">
                  {projeto.categoria}
                </p>
                <p className="font-mono text-apoio mt-0.5 text-muted">
                  {projeto.periodo}
                </p>

                {/* 15px em coluna de ~340px: 17px daria linha curta demais */}
                <p className="text-apoio mt-4 leading-[1.7] text-muted text-pretty">
                  {projeto.resumo}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                  {projeto.destaques.map((item) => (
                    <li key={item} className="text-apoio flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                      />
                      <span className="leading-[1.65] text-ink/80">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto">
                  <Chips stack={projeto.stack} />

                  {/* os dois links convivem quando o projeto tem página aqui
                      dentro e sistema no ar: um leva à oferta, o outro é a
                      prova de que ela existe. Numa linha só, pra não virar
                      pilha de chamadas concorrendo entre si */}
                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                    {projeto.interno ? (
                      <Link
                        href={projeto.interno}
                        className="text-corpo inline-flex items-center gap-2 font-medium text-teal transition-colors hover:text-teal-dark"
                      >
                        Conhecer o produto
                        <ArrowRight className="h-4 w-4" strokeWidth={2} />
                      </Link>
                    ) : null}

                    {projeto.externo && projeto.externoRotulo ? (
                      <LinkExterno
                        href={projeto.externo}
                        rotulo={projeto.externoRotulo}
                      />
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
