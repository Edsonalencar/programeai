"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { IconeWhatsapp } from "@/components/marca";
import { cta, nav, produtos } from "@/lib/site";

/*
  Menu do celular. Existe porque a maior parte do tráfego chega pelo link da bio
  do Instagram, ou seja, em tela pequena: sem isso, as páginas de produto só
  seriam alcançáveis por quem rola a home até o meio.

  Fecha em três situações, e as três importam: ao tocar em um item, ao apertar
  Esc e quando a tela cresce até o ponto em que o menu de desktop aparece. A
  terceira evita o painel ficar aberto e invisível depois de girar o aparelho.
*/
export function MenuMobile() {
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    if (!aberto) return;

    function noTeclado(evento: KeyboardEvent) {
      if (evento.key === "Escape") setAberto(false);
    }

    // 1024px é o mesmo ponto de corte do `lg:` que revela a navegação de desktop
    const largura = window.matchMedia("(min-width: 1024px)");
    function naLargura(evento: MediaQueryListEvent) {
      if (evento.matches) setAberto(false);
    }

    document.addEventListener("keydown", noTeclado);
    largura.addEventListener("change", naLargura);

    return () => {
      document.removeEventListener("keydown", noTeclado);
      largura.removeEventListener("change", naLargura);
    };
  }, [aberto]);

  return (
    <>
      <button
        type="button"
        onClick={() => setAberto((valor) => !valor)}
        aria-expanded={aberto}
        aria-controls="menu-mobile"
        aria-label={aberto ? "Fechar menu" : "Abrir menu"}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-teal hover:text-teal lg:hidden"
      >
        {aberto ? (
          <X className="h-5 w-5" strokeWidth={2} />
        ) : (
          <Menu className="h-5 w-5" strokeWidth={2} />
        )}
      </button>

      {aberto ? (
        <div
          id="menu-mobile"
          /*
            Fundo sólido, não translúcido: com bg-white/95 e blur, o título do
            hero atravessava o painel e o menu ficava ilegível. Aqui o vidro
            fosco não compensa perder a leitura.
          */
          className="absolute inset-x-0 top-16 max-h-[calc(100svh-4rem)] overflow-y-auto border-b border-line bg-white shadow-[0_24px_50px_-24px_rgba(11,18,32,0.25)] lg:hidden"
        >
          <div className="px-6 pt-6 pb-8">
            <p className="font-mono text-rotulo text-muted uppercase">
              Produtos
            </p>
            <div className="mt-4 space-y-3">
              {produtos.map((produto) => (
                <Link
                  key={produto.href}
                  href={produto.href}
                  onClick={() => setAberto(false)}
                  className="block rounded-2xl border border-line bg-mist/60 p-4 transition-colors hover:border-teal/40"
                >
                  <div className="font-display text-lead flex items-center justify-between gap-3 font-bold">
                    {produto.nome}
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-teal"
                      strokeWidth={2}
                    />
                  </div>
                  <p className="text-apoio mt-1 text-muted text-pretty">
                    {produto.promessa}
                  </p>
                </Link>
              ))}
            </div>

            <p className="font-mono text-rotulo mt-8 text-muted uppercase">
              Navegue
            </p>
            <nav aria-label="Navegação principal, celular">
              <ul className="mt-3 divide-y divide-line border-t border-line">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setAberto(false)}
                      className="text-corpo block py-3 text-ink/85 transition-colors hover:text-teal"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <a
              href={cta.diagnostico}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setAberto(false)}
              className="text-corpo mt-7 flex items-center justify-center gap-2 rounded-full bg-teal px-6 py-3.5 font-medium text-white"
            >
              <IconeWhatsapp className="h-4.5 w-4.5" />
              Diagnóstico gratuito
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
