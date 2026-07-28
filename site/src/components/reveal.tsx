"use client";

import { motion } from "motion/react";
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
 *
 * `prefers-reduced-motion` é tratado em CSS, no globals.css, e não com o hook
 * `useReducedMotion`. Motivo: o hook devolve null no servidor e o valor real
 * só depois da hidratação. Trocar de `motion.div` pra `div` nesse meio-tempo
 * gerava divergência de hidratação que o React não corrige ("This won't be
 * patched up"), o `opacity: 0` vindo do servidor ficava grudado no DOM e o
 * site inteiro aparecia em branco pra quem tem movimento reduzido ligado.
 *
 * Em CSS a regra vale desde a primeira pintura, sem depender de JavaScript.
 */
export function Reveal({
  children,
  className,
  atraso = 0,
  deslocamento = 16,
}: Props) {
  return (
    <motion.div
      data-reveal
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
