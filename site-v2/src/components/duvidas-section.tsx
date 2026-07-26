import { Reveal } from "@/components/reveal";
import { Plus } from "lucide-react";

/**
 * FAQ em `<details>` nativo: abre sem JavaScript, é acessível por teclado de
 * graça e o conteúdo já vem no HTML pro Google e pras IAs lerem.
 * A mesma lista alimenta o schema FAQPage, em duvidas.ts.
 */
import { duvidas } from "@/lib/duvidas";

export function DuvidasSection() {
  return (
    <section id="duvidas" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal className="text-center">
          <div>
            <p className="font-mono text-[0.7rem] tracking-[0.22em] text-teal uppercase">
              Dúvidas
            </p>
            <h2 className="font-display mt-4 text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.1] font-extrabold tracking-tight text-balance">
              O que costuma vir antes da conversa
            </h2>
          </div>
        </Reveal>

        <div className="mt-14">
          {duvidas.map((item, i) => (
            <Reveal key={item.pergunta} atraso={i * 0.04} deslocamento={10}>
              <details className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-medium marker:content-none">
                  <span>{item.pergunta}</span>
                  <Plus
                    className="h-4 w-4 shrink-0 text-teal transition-transform duration-200 group-open:rotate-45"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                </summary>
                <p className="max-w-[68ch] pb-6 leading-relaxed text-muted">
                  {item.resposta}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
