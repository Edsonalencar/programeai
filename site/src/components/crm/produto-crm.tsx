import { Reveal } from "@/components/reveal";
import { Tela } from "@/components/tela";
import { dores, indicadores, pilares } from "@/lib/crm";

/*
  O corpo da página: primeiro a dor reconhecível, depois os cinco pilares na ordem
  natural do negócio de uma agência, e no fim a leitura que a primeira tela
  entrega.

  Cada pilar repete a estrutura da seção de soluções da home: texto de um lado,
  tela do outro, alternando o lado a cada bloco. Não é falta de ideia, é a mesma
  gramática visual do site aplicada a um contexto de produto.
*/

export function ProblemaCrm() {
  return (
    <section className="relative bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <Reveal className="min-w-0">
            <div>
              <p className="font-mono text-rotulo text-teal uppercase">
                O problema
              </p>
              <h2 className="font-display text-h2 mt-4 font-extrabold text-balance">
                A agência não quebra de uma vez, ela vaza aos poucos
              </h2>
              <p className="text-corpo mt-6 max-w-[52ch] text-muted text-pretty">
                Planilha aqui, quadro lá, combinado no WhatsApp e anotação no
                caderno. Cada ferramenta resolve um pedaço e ninguém enxerga o
                caminho inteiro. O prejuízo raramente aparece como um problema
                grande: aparece como cinco pequenos, todo mês.
              </p>
            </div>
          </Reveal>

          <Reveal className="min-w-0" atraso={0.1}>
            <ul className="space-y-3">
              {dores.map((dor) => (
                <li
                  key={dor}
                  className="text-corpo flex gap-3.5 rounded-2xl border border-line bg-white p-4"
                >
                  {/* traço vermelho seria alarme, e a paleta é sóbria por
                      princípio. O sinal aqui é a barra em cinza, discreta */}
                  <span
                    aria-hidden="true"
                    className="mt-1 h-5 w-0.5 shrink-0 rounded-full bg-line"
                  />
                  <span className="text-ink/85">{dor}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function PilaresCrm() {
  return (
    <section id="modulos" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div>
            <p className="font-mono text-rotulo text-teal uppercase">
              O que tem dentro
            </p>
            <h2 className="font-display text-h2 mt-4 font-extrabold text-balance">
              Cinco partes que funcionam como uma
            </h2>
            <p className="text-lead mt-5 text-muted text-pretty">
              Cada uma resolve uma etapa do caminho, e é a ligação entre elas que
              faz a diferença. O que foi negociado chega na entrega, e o que foi
              entregue chega no financeiro.
            </p>
          </div>
        </Reveal>

        <div className="mt-20 space-y-24 sm:space-y-32">
          {pilares.map((pilar, i) => (
            <div
              key={pilar.n}
              className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16"
            >
              {/* min-w-0 nos dois filhos: sem isso o min-content da tela vira o
                  piso da coluna de texto e estoura em viewport estreita */}
              <Reveal
                className={`min-w-0 ${i % 2 === 1 ? "lg:order-2" : ""}`}
                deslocamento={20}
              >
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-rotulo tracking-normal text-muted">
                      {pilar.n}
                    </span>
                    <span className="font-mono text-rotulo text-teal uppercase">
                      {pilar.rotulo}
                    </span>
                  </div>

                  <h3 className="font-display text-h3 mt-4 font-extrabold text-balance">
                    {pilar.titulo}
                  </h3>

                  <p className="text-corpo mt-5 max-w-[52ch] text-muted text-pretty">
                    {pilar.texto}
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-line pt-7">
                    {pilar.itens.map((item) => (
                      <li key={item} className="text-corpo flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-[0.62rem] h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                        />
                        <span className="text-ink/85">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal
                className={`min-w-0 ${i % 2 === 1 ? "lg:order-1" : ""}`}
                atraso={0.1}
                deslocamento={24}
              >
                <Tela
                  src={pilar.imagem}
                  alt={pilar.alt}
                  largura={pilar.largura}
                  altura={pilar.altura}
                  sizes="(max-width: 1024px) 92vw, 560px"
                />
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function IndicadoresCrm() {
  return (
    <section className="relative bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div>
            <p className="font-mono text-rotulo text-teal uppercase">
              Primeira tela
            </p>
            <h2 className="font-display text-h2 mt-4 font-extrabold text-balance">
              A leitura do mês em quinze segundos
            </h2>
            <p className="text-lead mt-5 text-muted text-pretty">
              Você abre o sistema e já sabe se o mês está de pé. Sem montar
              relatório, sem cruzar planilha, sem perguntar pra ninguém.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {indicadores.map((indicador, i) => (
            <Reveal key={indicador.nome} atraso={i * 0.06} deslocamento={16}>
              <div className="h-full rounded-2xl border border-line bg-white p-6">
                <div className="font-display text-subtitulo font-extrabold text-balance">
                  {indicador.nome}
                </div>
                <p className="text-apoio mt-2 leading-[1.7] text-muted text-pretty">
                  {indicador.texto}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
