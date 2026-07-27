import { Glifo, Marca } from "@/components/marca";
import { Botao } from "@/components/ui/botao";
import { cta, nav } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/80 backdrop-blur-md backdrop-saturate-150">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#topo"
          className="flex items-center gap-2.5 text-xl"
          aria-label="ProgrameAi, ir para o topo"
        >
          {/* 24px: o glifo é subordinado ao wordmark, não concorre com ele */}
          <Glifo className="h-6 w-auto shrink-0" />
          <Marca />
        </a>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Navegação principal"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-apoio text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <Botao href={cta.principal}>Agendar conversa</Botao>
      </div>
    </header>
  );
}
