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
            <p className="font-mono text-rotulo text-teal uppercase">
              Dúvidas
            </p>
            <h2 className="font-display text-h2 mt-4 font-extrabold text-balance">
              O que costuma vir antes da conversa
            </h2>
          </div>
        </Reveal>

        <div className="mt-14">
          {duvidas.map((item, i) => (
            <Reveal key={item.pergunta} atraso={i * 0.04} deslocamento={10}>
              <details className="group border-b border-line">
                <summary className="text-lead flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left font-medium marker:content-none">
                  <span className="text-pretty">{item.pergunta}</span>
                  <Plus
                    className="h-5 w-5 shrink-0 text-teal transition-transform duration-200 group-open:rotate-45"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                </summary>
                <p className="text-corpo max-w-[68ch] pb-6 text-muted text-pretty">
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
