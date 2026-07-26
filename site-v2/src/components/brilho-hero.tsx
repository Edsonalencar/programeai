"use client";

import { MeshGradient } from "@paper-design/shaders-react";
import { useReducedMotion } from "motion/react";

/**
 * Luz de fundo do hero: shader WebGL de mesh gradient rodando na GPU.
 *
 * A paleta é branco, cinza-névoa e um sopro de teal, com opacidade baixa.
 * A regra do design guide é "nada de degradê berrante", então isso precisa ler
 * como papel iluminado, não como fundo de SaaS.
 *
 * Com `prefers-reduced-motion` a velocidade vai a zero: o shader ainda pinta o
 * gradiente, só não se move.
 */
export function BrilhoHero({ className }: { className?: string }) {
  const semMovimento = useReducedMotion();

  return (
    <MeshGradient
      className={className}
      colors={["#ffffff", "#f4f8f8", "#d8ebe9", "#93c8c5"]}
      distortion={0.75}
      swirl={0.28}
      speed={semMovimento ? 0 : 0.14}
      scale={1.15}
      offsetY={-0.25}
      grainOverlay={0.03}
      maxPixelCount={1_400_000}
      aria-hidden="true"
    />
  );
}
