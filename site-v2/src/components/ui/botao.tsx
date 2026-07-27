import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variante = "primario" | "fantasma" | "discreto" | "champagne";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 active:scale-[0.98]";

const variantes: Record<Variante, string> = {
  primario:
    "bg-teal text-white hover:bg-teal-dark shadow-[0_10px_30px_-12px_rgba(14,124,123,0.55)] hover:shadow-[0_14px_34px_-12px_rgba(14,124,123,0.65)]",
  fantasma:
    "border border-line bg-white/70 text-ink backdrop-blur-sm hover:border-teal hover:text-teal",
  discreto: "text-teal hover:text-teal-dark",
  /* acento do Agenda Cheia. Texto escuro sobre o dourado, como pede o design-guide da sub-marca. */
  champagne:
    "bg-ac-champagne text-ac-espresso font-semibold hover:bg-ac-champagne-claro shadow-[0_10px_30px_-12px_rgba(201,169,106,0.5)]",
};

const tamanhos = {
  md: "px-5 py-2.5 text-apoio",
  lg: "px-7 py-3.5 text-corpo",
} as const;

type Props = ComponentProps<"a"> & {
  variante?: Variante;
  tamanho?: keyof typeof tamanhos;
  children: ReactNode;
};

/**
 * As classes do botão, sem o elemento.
 *
 * Existe porque o `Botao` daqui é sempre um link, e o formulário de captação
 * precisa de um `<button type="submit">` de verdade. Em vez de duplicar a
 * aparência lá, o submit pede as classes aqui: a identidade do botão continua
 * tendo um dono só.
 */
export function classesBotao({
  variante = "primario",
  tamanho = "md",
  className = "",
}: {
  variante?: Variante;
  tamanho?: keyof typeof tamanhos;
  className?: string;
} = {}) {
  return `${base} ${variantes[variante]} ${tamanhos[tamanho]} ${className}`;
}

/**
 * Link com cara de botão. Os destinos possíveis são três: WhatsApp, uma âncora
 * da home ou uma página de produto do próprio site.
 *
 * Rota interna sai como `next/link` pra navegar sem recarregar a página inteira;
 * link externo abre em outra aba com `rel` seguro. Quem chama não precisa saber
 * de nada disso, só passa o href.
 */
export function Botao({
  variante = "primario",
  tamanho = "md",
  className = "",
  children,
  ...resto
}: Props) {
  const href = typeof resto.href === "string" ? resto.href : "";
  const externo = href.startsWith("http");
  const classes = classesBotao({ variante, tamanho, className });

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes} {...resto}>
        {children}
      </Link>
    );
  }

  return (
    <a
      className={classes}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...resto}
    >
      {children}
    </a>
  );
}
