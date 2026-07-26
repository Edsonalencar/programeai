"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** atraso em segundos, pra escalonar itens de uma lista */
  atraso?: number;
  /** deslocamento vertical inicial em px */
  deslocamento?: number;
};

/**
 * Entrada suave quando o elemento aparece na viewport. Dispara uma vez só.
 * Com `prefers-reduced-motion` não anima nada: renderiza direto no lugar.
 */
export function Reveal({
  children,
  className,
  atraso = 0,
  deslocamento = 16,
}: Props) {
  const semMovimento = useReducedMotion();

  if (semMovimento) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: deslocamento }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-72px" }}
      transition={{ duration: 0.6, delay: atraso, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
