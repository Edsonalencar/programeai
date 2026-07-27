import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MalhaNeural } from "@/components/malha-neural";
import { IconeWhatsapp } from "@/components/marca";
import { Reveal } from "@/components/reveal";
import { Tela } from "@/components/tela";
import { Botao } from "@/components/ui/botao";
import { ciclo } from "@/lib/crm";
import { apps, cta } from "@/lib/site";

/*
  Abertura da página do CRM. Fica no mundo visual da marca-mãe (branco, teal,
  Geist), porque o produto é da ProgrameAi e assinado por ela. Só o Agenda Cheia
  tem identidade própria.

  Sem o shader do hero da home aqui: aquele efeito é a entrada da marca e custa
  um pacote de shaders só pra ele. Numa página de produto, o que precisa aparecer
  rápido é a tela do sistema.

  O print entra com `prioridade`: é a imagem mais importante da página e a única
  que vale a pena tirar da fila de carregamento.
*/
export function HeroCrm() {
  return (
    <section
      id="topo"
      className="relative overflow-hidden border-b border-line bg-white pt-16 pb-20 sm:pt-24"
    >
      <MalhaNeural className="absolute inset-0" densidade={1.2} intensidade={0.9} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_28%,#ffffff_0%,rgba(255,255,255,0.9)_45%,rgba(255,255,255,0.5)_70%,rgba(255,255,255,0)_90%)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent to-white" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="font-mono text-rotulo text-teal uppercase">
              <span aria-hidden="true">&gt;_</span> ProgrameAi CRM · assinatura
              mensal
            </p>
          </Reveal>

          <Reveal atraso={0.08}>
            <h1 className="font-display text-h1 mt-6 font-extrabold text-balance">
              Do primeiro contato ao
              <br />
              <span className="text-teal">último boleto.</span>
            </h1>
          </Reveal>

          <Reveal atraso={0.16}>
            <p className="text-lead mx-auto mt-7 max-w-[56ch] text-muted text-pretty">
              O sistema que acompanha a sua agência do lead ao recebimento.
              Cliente, funil, proposta, projeto e financeiro conversando entre si,
              em vez de quatro ferramentas coladas com fita adesiva.
            </p>
          </Reveal>

          <Reveal atraso={0.24}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Botao href={cta.crm} tamanho="lg">
                <IconeWhatsapp className="h-4.5 w-4.5" />
                Quero assinar
              </Botao>
              <Botao href={cta.crmDemonstracao} variante="fantasma" tamanho="lg">
                Ver uma demonstração
              </Botao>
            </div>
          </Reveal>

          {/*
            O endereço do sistema em produção logo abaixo do CTA. Não é
            navegação, é prova: nenhuma frase de copy convence tanto quanto o
            produto estar no ar e clicável. O ponto pulsando reforça que está
            rodando agora, não que existiu um dia.
          */}
          <Reveal atraso={0.32}>
            <p className="font-mono text-apoio mt-7 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-muted">
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
                </span>
                No ar em
              </span>
              <a
                href={apps.crm}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-teal transition-colors hover:text-teal-dark"
              >
                crm.programeai.com.br
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
              </a>
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-16" atraso={0.4} deslocamento={24}>
          <Tela
            src="/projetos/crm-dashboard.png"
            alt="Dashboard do ProgrameAi CRM, com valor em negociação, propostas em aberto, taxa de conversão e funil de oportunidades por estágio"
            largura={1918}
            altura={959}
            prioridade
            sizes="(max-width: 1152px) 92vw, 1100px"
          />
        </Reveal>

        {/*
          O ciclo como faixa embaixo do print, ainda na primeira tela. Diz em
          cinco palavras o que a página vai detalhar em cinco seções, e mostra que
          é um caminho contínuo e não uma lista de módulos soltos.
        */}
        <Reveal className="mt-14" atraso={0.48} deslocamento={12}>
          <ol className="flex flex-wrap items-center justify-center gap-x-3 gap-y-4 border-t border-line pt-8">
            {ciclo.map((etapa, i) => (
              <li key={etapa.nome} className="flex items-center gap-3">
                <div>
                  <div className="font-display text-lead font-bold">
                    {etapa.nome}
                  </div>
                  <div className="text-apoio mt-0.5 text-muted">
                    {etapa.texto}
                  </div>
                </div>
                {i < ciclo.length - 1 ? (
                  <ArrowRight
                    aria-hidden="true"
                    className="ml-1 hidden h-4 w-4 shrink-0 text-teal sm:block"
                    strokeWidth={2}
                  />
                ) : null}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
