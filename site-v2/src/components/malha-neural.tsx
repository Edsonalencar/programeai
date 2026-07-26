"use client";

import { useEffect, useRef } from "react";

/**
 * Malha de nós conectados desenhada em canvas 2D, na cor de acento da marca.
 *
 * Decisões que importam:
 * - semente fixa no PRNG, então o desenho é idêntico em toda visita e não conflita com o SSR
 * - devicePixelRatio limitado a 2, pra não renderizar 4x pixel em tela retina grande
 * - 30fps travado: é textura de fundo, não animação de herói, e economiza bateria
 * - pausa quando a aba está oculta e quando a seção sai da viewport
 * - `prefers-reduced-motion` desenha um único frame estático
 */

/** mulberry32: PRNG pequeno e determinístico. */
function prng(semente: number) {
  return function proximo() {
    semente |= 0;
    semente = (semente + 0x6d2b79f5) | 0;
    let t = Math.imul(semente ^ (semente >>> 15), 1 | semente);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type No = {
  /** posição de repouso */
  bx: number;
  by: number;
  /** posição atual, já com deriva e empurrão do ponteiro */
  x: number;
  y: number;
  fase: number;
  vel: number;
  amp: number;
  raio: number;
};

type Aresta = { a: number; b: number; d: number };
type Pulso = { aresta: number; t: number; vel: number; inverso: boolean };

const SEMENTE = 0x0e7c7b;
const RAIO_PONTEIRO = 150;
const FORCA_PONTEIRO = 14;
const FPS = 30;
/** múltiplo do espaçamento até onde dois nós ainda se conectam */
const ALCANCE = 1.55;

type Props = {
  className?: string;
  /** multiplica o espaçamento da grade: maior deixa a malha mais esparsa */
  densidade?: number;
  /** opacidade global da malha, pra calibrar por seção */
  intensidade?: number;
  /** cor dos nós: escuros sobre fundo claro, claros sobre fundo escuro */
  tema?: "claro" | "escuro";
};

export function MalhaNeural({
  className,
  densidade = 1,
  intensidade = 1,
  tema = "claro",
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = boxRef.current;
    if (!canvas || !box) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const semMovimento = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let nos: No[] = [];
    let arestas: Aresta[] = [];
    let pulsos: Pulso[] = [];
    let espacoBase = 60;
    let dpr = 1;
    let frame = 0;
    let ultimo = 0;
    let contadorPulso = 0;
    let visivel = true;
    const rand = prng(SEMENTE);
    const ponteiro = { x: -9999, y: -9999, ativo: 0 };

    // Sprite de brilho pré-renderizado. Desenhar imagem é bem mais barato que
    // criar um gradiente radial por nó, por frame.
    const brilho = document.createElement("canvas");
    brilho.width = 128;
    brilho.height = 128;
    const bctx = brilho.getContext("2d");
    if (bctx) {
      const g = bctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, "rgba(14, 124, 123, 0.85)");
      g.addColorStop(1, "rgba(14, 124, 123, 0)");
      bctx.fillStyle = g;
      bctx.beginPath();
      bctx.arc(64, 64, 64, 0, Math.PI * 2);
      bctx.fill();
    }

    const preparar = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
    };

    const desenharArestas = (comPonteiro: boolean) => {
      const alcance = espacoBase * ALCANCE;
      for (const aresta of arestas) {
        const a = nos[aresta.a];
        const b = nos[aresta.b];

        let realce = 0;
        if (comPonteiro && ponteiro.ativo > 0) {
          const meioX = (a.x + b.x) / 2;
          const meioY = (a.y + b.y) / 2;
          const dist = Math.hypot(meioX - ponteiro.x, meioY - ponteiro.y);
          realce =
            Math.max(0, 1 - dist / (RAIO_PONTEIRO + 40)) * ponteiro.ativo;
        }

        const proximidade = 1 - aresta.d / alcance;
        const alfa = (0.1 + proximidade * 0.1 + realce * 0.34) * intensidade;

        ctx.strokeStyle = `rgba(14, 124, 123, ${Math.min(1, alfa).toFixed(3)})`;
        ctx.lineWidth = 0.75 + realce * 1.1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    };

    const desenharNos = () => {
      const corPonto =
        tema === "escuro"
          ? `rgba(226, 244, 255, ${Math.min(1, 0.5 * intensidade).toFixed(3)})`
          : `rgba(11, 18, 32, ${Math.min(1, 0.32 * intensidade).toFixed(3)})`;
      for (const no of nos) {
        const t = no.raio * 5.5;
        ctx.globalAlpha = Math.min(1, 0.26 * intensidade);
        ctx.drawImage(brilho, no.x - t, no.y - t, t * 2, t * 2);
        ctx.globalAlpha = 1;
        ctx.fillStyle = corPonto;
        ctx.beginPath();
        ctx.arc(no.x, no.y, no.raio, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const desenharEstatico = () => {
      preparar();
      for (const no of nos) {
        no.x = no.bx;
        no.y = no.by;
      }
      desenharArestas(false);
      desenharNos();
    };

    const construir = () => {
      const rect = box.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      const estreito = w < 640;
      espacoBase =
        Math.max(52, Math.min(w, h) / (estreito ? 6 : 9)) * densidade;

      const jitter = espacoBase * 0.36;
      const colunas = Math.ceil(w / espacoBase) + 2;
      const linhas = Math.ceil(h / espacoBase) + 2;
      const local = prng(SEMENTE);

      nos = [];
      for (let l = 0; l < linhas; l++) {
        // linhas ímpares deslocadas: grade hexagonal, malha mais orgânica que xadrez
        const desloca = l % 2 ? espacoBase / 2 : 0;
        for (let c = 0; c < colunas; c++) {
          const bx =
            -espacoBase +
            c * espacoBase +
            desloca +
            (local() - 0.5) * 2 * jitter;
          const by =
            -espacoBase + l * espacoBase + (local() - 0.5) * 2 * jitter;
          nos.push({
            bx,
            by,
            x: bx,
            y: by,
            fase: local() * Math.PI * 2,
            vel: 0.22 + local() * 0.3,
            amp: espacoBase * (0.05 + local() * 0.07),
            raio: 0.9 + local() * 1.1,
          });
        }
      }

      // cada nó liga nos 3 vizinhos mais próximos dentro do alcance, sem duplicar
      const alcance = espacoBase * ALCANCE;
      const vistas = new Set<string>();
      arestas = [];
      for (let i = 0; i < nos.length; i++) {
        const perto: { j: number; d: number }[] = [];
        for (let j = 0; j < nos.length; j++) {
          if (i === j) continue;
          const d = Math.hypot(nos[i].bx - nos[j].bx, nos[i].by - nos[j].by);
          if (d < alcance) perto.push({ j, d });
        }
        perto.sort((x, y) => x.d - y.d);
        for (const { j, d } of perto.slice(0, 3)) {
          const chave = i < j ? `${i}-${j}` : `${j}-${i}`;
          if (vistas.has(chave)) continue;
          vistas.add(chave);
          arestas.push({ a: Math.min(i, j), b: Math.max(i, j), d });
        }
      }

      pulsos = [];
      if (semMovimento) desenharEstatico();
    };

    const passo = (agora: number) => {
      frame = requestAnimationFrame(passo);
      if (!visivel) return;

      const decorrido = agora - ultimo;
      const intervalo = 1000 / FPS;
      if (decorrido < intervalo) return;
      const dt = Math.min(64, decorrido) / 1000;
      ultimo = agora - (decorrido % intervalo);

      preparar();
      ponteiro.ativo = Math.max(0, ponteiro.ativo - dt * 0.6);

      for (const no of nos) {
        // deriva: dois senos defasados, cada nó com fase e amplitude próprias
        const dx = Math.sin(agora * 0.001 * no.vel + no.fase) * no.amp;
        const dy = Math.cos(agora * 0.0013 * no.vel + no.fase * 1.3) * no.amp;
        let alvoX = no.bx + dx;
        let alvoY = no.by + dy;

        if (ponteiro.ativo > 0) {
          const vx = no.x - ponteiro.x;
          const vy = no.y - ponteiro.y;
          const dist = Math.hypot(vx, vy);
          if (dist < RAIO_PONTEIRO) {
            const forca =
              (1 - dist / RAIO_PONTEIRO) * FORCA_PONTEIRO * ponteiro.ativo;
            alvoX += (vx / (dist || 1)) * forca;
            alvoY += (vy / (dist || 1)) * forca;
          }
        }

        // interpolação suave, pra não teleportar quando o ponteiro passa rápido
        const suavizacao = Math.min(1, dt * 4.2);
        no.x += (alvoX - no.x) * suavizacao;
        no.y += (alvoY - no.y) * suavizacao;
      }

      desenharArestas(true);

      // pulsos de luz viajando pelas conexões, no máximo 22 vivos ao mesmo tempo
      contadorPulso -= dt;
      if (contadorPulso <= 0 && arestas.length && pulsos.length < 28) {
        contadorPulso = 0.14 + rand() * 0.24;
        pulsos.push({
          aresta: Math.floor(rand() * arestas.length),
          t: 0,
          vel: 0.6 + rand() * 0.8,
          inverso: rand() > 0.5,
        });
      }
      pulsos = pulsos.filter((p) => p.t < 1);
      for (const pulso of pulsos) {
        pulso.t += dt * pulso.vel;
        const aresta = arestas[pulso.aresta];
        if (!aresta) continue;
        const t = pulso.inverso ? 1 - pulso.t : pulso.t;
        const a = nos[aresta.a];
        const b = nos[aresta.b];
        const px = a.x + (b.x - a.x) * t;
        const py = a.y + (b.y - a.y) * t;
        // seno faz o pulso nascer e morrer suave, sem pisca-pisca
        ctx.globalAlpha = Math.min(
          1,
          0.85 * Math.sin(Math.min(1, pulso.t) * Math.PI) * intensidade,
        );
        ctx.drawImage(brilho, px - 9, py - 9, 18, 18);
        // núcleo sólido: o brilho sozinho some no fundo claro
        ctx.fillStyle = "rgba(14, 124, 123, 0.9)";
        ctx.beginPath();
        ctx.arc(px, py, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      desenharNos();
    };

    const moverPonteiro = (cx: number, cy: number) => {
      const rect = canvas.getBoundingClientRect();
      ponteiro.x = cx - rect.left;
      ponteiro.y = cy - rect.top;
      ponteiro.ativo = 1;
    };
    const noMouse = (e: MouseEvent) => moverPonteiro(e.clientX, e.clientY);
    const noToque = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) moverPonteiro(t.clientX, t.clientY);
    };
    const naVisibilidade = () => {
      visivel = !document.hidden;
      if (visivel) ultimo = performance.now();
    };

    construir();

    const observadorTamanho = new ResizeObserver(() => construir());
    observadorTamanho.observe(box);

    // fora da viewport não gasta frame
    const observadorVista = new IntersectionObserver(
      ([entrada]) => {
        visivel = entrada.isIntersecting;
        if (visivel) ultimo = performance.now();
      },
      { rootMargin: "120px" },
    );
    observadorVista.observe(box);

    if (semMovimento) {
      desenharEstatico();
    } else {
      window.addEventListener("mousemove", noMouse);
      window.addEventListener("touchmove", noToque, { passive: true });
      window.addEventListener("touchstart", noToque, { passive: true });
      document.addEventListener("visibilitychange", naVisibilidade);
      ultimo = performance.now();
      frame = requestAnimationFrame(passo);
    }

    return () => {
      cancelAnimationFrame(frame);
      observadorTamanho.disconnect();
      observadorVista.disconnect();
      window.removeEventListener("mousemove", noMouse);
      window.removeEventListener("touchmove", noToque);
      window.removeEventListener("touchstart", noToque);
      document.removeEventListener("visibilitychange", naVisibilidade);
    };
  }, [densidade, intensidade, tema]);

  return (
    <div ref={boxRef} className={className} aria-hidden="true">
      <canvas
        ref={canvasRef}
        className="pointer-events-none block h-full w-full"
      />
    </div>
  );
}
