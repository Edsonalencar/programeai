import { Reveal } from "@/components/reveal";
import { Check } from "lucide-react";

/*
  O funil comercial descrito em _memoria/comercial.md, traduzido pro cliente:
  diagnóstico, entrega, acompanhamento. Fundo névoa pra quebrar o ritmo de
  branco e marcar que essa seção é sobre método, não sobre produto.
*/

const perguntasDiagnostico = [
  "Qual é o seu negócio hoje",
  "Onde ele precisa chegar",
  "Qual a maior dor agora",
  "O que resolver primeiro",
];

const meses = [42, 55, 48, 70, 64, 82, 100];

export function ProcessoSection() {
  return (
    <section id="processo" className="relative bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div>
            <p className="font-mono text-rotulo text-teal uppercase">
              Como funciona
            </p>
            <h2 className="font-display text-h2 mt-4 font-extrabold text-balance">
              Do diagnóstico ao sistema no ar
            </h2>
            <p className="text-lead mt-5 text-muted text-pretty">
              Escopo fechado, prazo dito na frente e acompanhamento depois da
              entrega. Sem orçamento no vácuo e sem projeto que não termina.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          <Reveal deslocamento={20}>
            <Passo
              n="01"
              titulo="Diagnóstico gratuito"
              texto="Uma conversa curta pra entender sua operação e onde está o gargalo. Se não fizer sentido trabalhar junto, eu falo isso na hora."
            >
              <ul className="space-y-2.5">
                {perguntasDiagnostico.map((item, i) => (
                  <li key={item} className="text-apoio flex items-center gap-2.5">
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                        i === 0
                          ? "bg-teal text-white"
                          : "border border-line bg-white"
                      }`}
                    >
                      {i === 0 && <Check className="h-2.5 w-2.5" strokeWidth={4} />}
                    </span>
                    <span
                      className={i === 0 ? "text-muted line-through" : "text-ink/80"}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Passo>
          </Reveal>

          <Reveal atraso={0.1} deslocamento={20}>
            <Passo
              n="02"
              titulo="Projeto sob medida"
              texto="Site, sistema ou automação construídos pro seu processo, com preço fechado combinado antes de começar. Nada de template genérico com sua logo colada em cima."
            >
              <div className="flex flex-col justify-center gap-1 py-2 text-center">
                <span className="font-display text-subtitulo font-extrabold text-muted line-through">
                  Seu problema.
                </span>
                <span className="font-display text-subtitulo font-extrabold text-teal">
                  Resolvido.
                </span>
              </div>
            </Passo>
          </Reveal>

          <Reveal atraso={0.2} deslocamento={20}>
            <Passo
              n="03"
              titulo="Acompanhamento mensal"
              texto="Hospedagem, monitoramento, evoluções e suporte direto comigo. O sistema é infraestrutura do seu negócio, não pode ficar sem dono depois da entrega."
            >
              <div>
                {/* sem número de disponibilidade aqui: seria um SLA que não foi
                    medido nem contratado, e promessa vazia queima confiança */}
                <div className="flex items-baseline justify-between">
                  {/* rótulo de dentro do cartão simulado: usa a sub-escala tela-*,
                      senão os dois textos não caberiam lado a lado */}
                  <span className="font-mono text-tela-mini tracking-widest text-muted uppercase">
                    manutenção e evolução
                  </span>
                  <span className="font-mono text-tela-mini tracking-widest text-teal uppercase">
                    mês a mês
                  </span>
                </div>
                <div className="mt-3 flex h-14 items-end gap-1.5">
                  {meses.map((altura, i) => (
                    <span
                      key={i}
                      style={{ height: `${altura}%` }}
                      className={`flex-1 rounded-t-sm ${
                        i === meses.length - 1 ? "bg-teal" : "bg-teal/25"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </Passo>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Passo({
  n,
  titulo,
  texto,
  children,
}: {
  n: string;
  titulo: string;
  texto: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full flex-col">
      {/* tracking-normal anula o 0.14em do token: dentro do círculo o espaço
          final do último caractere joga o número pra esquerda do centro */}
      <span className="font-mono text-rotulo flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white tracking-normal text-teal">
        {n}
      </span>
      <h3 className="font-display text-subtitulo mt-5 font-bold text-balance">
        {titulo}
      </h3>
      <p className="text-corpo mt-3 text-muted text-pretty">{texto}</p>
      <div className="mt-6 flex flex-1 flex-col justify-end">
        <div className="rounded-2xl border border-line bg-white/70 p-4">
          {children}
        </div>
      </div>
    </div>
  );
}
