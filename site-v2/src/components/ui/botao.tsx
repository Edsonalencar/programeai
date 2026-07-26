import type { ComponentProps, ReactNode } from "react";

type Variante = "primario" | "fantasma" | "discreto";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 active:scale-[0.98]";

const variantes: Record<Variante, string> = {
  primario:
    "bg-teal text-white hover:bg-teal-dark shadow-[0_10px_30px_-12px_rgba(14,124,123,0.55)] hover:shadow-[0_14px_34px_-12px_rgba(14,124,123,0.65)]",
  fantasma:
    "border border-line bg-white/70 text-ink backdrop-blur-sm hover:border-teal hover:text-teal",
  discreto: "text-teal hover:text-teal-dark",
};

const tamanhos = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-[0.95rem]",
} as const;

type Props = ComponentProps<"a"> & {
  variante?: Variante;
  tamanho?: keyof typeof tamanhos;
  children: ReactNode;
};

/** Link com cara de botão. Todo CTA do site vai pro WhatsApp ou pra uma âncora. */
export function Botao({
  variante = "primario",
  tamanho = "md",
  className = "",
  children,
  ...resto
}: Props) {
  const externo = typeof resto.href === "string" && resto.href.startsWith("http");

  return (
    <a
      className={`${base} ${variantes[variante]} ${tamanhos[tamanho]} ${className}`}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...resto}
    >
      {children}
    </a>
  );
}
