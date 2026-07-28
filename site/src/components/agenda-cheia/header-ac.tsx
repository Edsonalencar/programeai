import Link from "next/link";
import { Botao } from "@/components/ui/botao";
import { cta, rotas } from "@/lib/site";

/*
  Header do Agenda Cheia. Não reaproveita o da ProgrameAi de propósito: aqui a
  marca que fala é a sub-marca, e o wordmark serifado sobre o escuro é o primeiro
  sinal de que esta página foi feita pra outra pessoa.

  A assinatura "por ProgrameAi" fica pequena e linkada pra home. É endosso, não
  concorrência: dá lastro sem roubar a cena, exatamente o papel que o design-guide
  da sub-marca descreve.
*/

export const navAc = [
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#cuidados", label: "Cuidados" },
  { href: "#quem-faz", label: "Quem faz" },
] as const;

export function HeaderAc() {
  return (
    <header className="border-ac-linha/70 bg-ac-espresso/85 sticky top-0 z-50 border-b backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        {/* dois links irmãos, não um dentro do outro: âncora dentro de âncora é
            HTML inválido e o navegador desmonta a marcação do jeito que quiser */}
        <div className="min-w-0">
          <a
            href="#topo"
            className="font-editorial text-ac-marfim block truncate text-xl leading-none"
          >
            Agenda <span className="text-ac-champagne">Cheia</span>
          </a>
          {/* sem `uppercase` de propósito: a grafia oficial da marca-mãe é
              ProgrameAi, com P e A maiúsculos, e caixa alta apagaria isso.
              Regra em ../../../identidade/design-guide.md */}
          <Link
            href={rotas.home}
            className="text-apoio text-ac-marfim/40 hover:text-ac-champagne mt-0.5 inline-block transition-colors"
          >
            por ProgrameAi
          </Link>
        </div>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Navegação da página"
        >
          {navAc.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-apoio text-ac-marfim/60 hover:text-ac-marfim transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <Botao href={cta.agendaCheia} variante="champagne" className="shrink-0">
          Falar comigo
        </Botao>
      </div>
    </header>
  );
}
