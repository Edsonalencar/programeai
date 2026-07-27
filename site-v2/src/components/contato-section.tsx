import Link from "next/link";
import { IconeWhatsapp, Marca } from "@/components/marca";
import { MalhaNeural } from "@/components/malha-neural";
import { Reveal } from "@/components/reveal";
import { Botao } from "@/components/ui/botao";
import { cta, nav, produtos, rotas, site } from "@/lib/site";

export function ContatoSection() {
  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-mist py-24 sm:py-32"
    >
      <MalhaNeural
        className="absolute inset-0"
        densidade={1.5}
        intensidade={0.65}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(245,246,248,0.92)_0%,rgba(245,246,248,0.6)_70%,rgba(245,246,248,0)_100%)]" />

      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <Reveal>
          <div>
            <p className="font-mono text-rotulo text-teal uppercase">
              Vamos conversar
            </p>
            <h2 className="font-display text-h2 mt-4 font-extrabold text-balance">
              Conte o que o seu negócio precisa resolver
            </h2>
            <p className="text-lead mx-auto mt-5 max-w-[48ch] text-muted text-pretty">
              O diagnóstico é gratuito e sem compromisso. A gente entende a dor,
              vê o que faz sentido resolver primeiro e você decide depois disso.
            </p>
            <div className="mt-9 flex justify-center">
              <Botao href={cta.diagnostico} tamanho="lg">
                <IconeWhatsapp className="h-4.5 w-4.5" />
                Falar no WhatsApp
              </Botao>
            </div>
            <div className="font-mono text-apoio mt-8 flex flex-wrap justify-center gap-x-7 gap-y-2 text-muted">
              <a
                href={`mailto:${site.email}`}
                className="transition-colors hover:text-teal"
              >
                {site.email}
              </a>
              <span>{site.telefone}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white py-14">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href={rotas.home} className="text-lg">
            <Marca />
          </Link>
          <p className="text-apoio mt-3 max-w-[34ch] text-muted text-pretty">
            {site.slogan}. Software sob medida pra quem leva o negócio a sério.
          </p>
        </div>

        {/* Coluna própria pros produtos: no rodapé é onde quem chegou ao fim da
            página procura o caminho, e as duas páginas de oferta são o destino
            mais valioso do site. */}
        <div>
          <p className="font-mono text-rotulo text-muted uppercase">Produtos</p>
          <ul className="text-apoio mt-4 space-y-2.5">
            {produtos.map((produto) => (
              <li key={produto.href}>
                <Link
                  href={produto.href}
                  className="text-muted transition-colors hover:text-teal"
                >
                  {produto.nome}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-rotulo text-muted uppercase">
            Navegue
          </p>
          <ul className="text-apoio mt-4 space-y-2.5">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-muted transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-rotulo text-muted uppercase">
            Contato
          </p>
          <ul className="text-apoio mt-4 space-y-2.5 text-muted">
            <li>
              <a
                href={cta.principal}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-teal"
              >
                WhatsApp: {site.telefone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="transition-colors hover:text-teal"
              >
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-teal"
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-line px-6 pt-6">
        <p className="text-apoio text-muted">
          © {new Date().getFullYear()} ProgrameAi · Desenvolvimento de software
        </p>
      </div>
    </footer>
  );
}
