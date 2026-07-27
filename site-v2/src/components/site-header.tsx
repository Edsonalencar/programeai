import Link from "next/link";
import { Glifo, Marca } from "@/components/marca";
import { MenuMobile } from "@/components/menu-mobile";
import { Botao } from "@/components/ui/botao";
import { cta, nav, rotas } from "@/lib/site";

/*
  Header da marca-mãe. Aparece na home e na página do CRM. O Agenda Cheia tem
  header próprio, porque lá a marca que fala é a sub-marca.

  A navegação completa só aparece em `lg`: com cinco itens mais o wordmark e o
  botão, em 768px tudo se encosta. Abaixo disso quem resolve é o menu do celular,
  que é justamente onde o link da bio do Instagram cai.
*/
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/80 backdrop-blur-md backdrop-saturate-150">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href={rotas.home}
          className="flex items-center gap-2.5 text-xl"
          aria-label="ProgrameAi, ir para a página inicial"
        >
          {/* 24px: o glifo é subordinado ao wordmark, não concorre com ele */}
          <Glifo className="h-6 w-auto shrink-0" />
          <Marca />
        </Link>

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Navegação principal"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-apoio text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/*
            O `hidden` vai no invólucro e não no próprio botão: o Botao já traz
            `inline-flex` na base, e as duas utilidades disputam a mesma
            propriedade. Escondendo o pai a regra é uma só e não depende da ordem
            em que o Tailwind gerou o CSS.

            Abaixo de sm o CTA quebrava em duas linhas e encostava no wordmark.
            Nesse tamanho quem leva ao WhatsApp é o menu e o botão flutuante.
          */}
          <div className="hidden sm:block">
            <Botao href={cta.principal}>Agendar conversa</Botao>
          </div>
          <MenuMobile />
        </div>
      </div>
    </header>
  );
}
