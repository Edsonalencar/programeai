@AGENTS.md

# Site da ProgrameAi (v2)

Site institucional da ProgrameAi. Herda tom de voz, marca e contexto de negócio
da raiz do MazyOS (`_memoria/` e `identidade/`). Não duplicar essas informações
aqui.

## Direção de design

Referência de engenharia: `quiros.vercel.app`, um site dark tech. A decisão foi
importar as técnicas e **não** a estética: a identidade da ProgrameAi é
minimalista premium em fundo branco com acento teal `#0E7C7B`, definida em
`../identidade/design-guide.md`, que é a fonte da verdade.

Ritmo de seções: branco, névoa, escuro (só a seção de autoridade), branco,
névoa. O escuro aparece uma vez, pra dar peso onde a decisão de confiar acontece.

## Stack

- Next.js 16 (App Router, Turbopack) e React 19
- Tailwind CSS v4, com os tokens da marca em `src/app/globals.css`
- `motion` (ex-framer-motion) só pra revelação ao rolar, via `src/components/reveal.tsx`
- `@paper-design/shaders-react` (`MeshGradient`) pro brilho de fundo do hero
- `lucide-react` pra ícones
- Fontes Geist e Geist Mono via `next/font`

## Rotas

- `/` — site institucional. Ritmo de fundo: branco (hero, soluções), névoa
  (produtos), branco (projetos), névoa (processo), escuro (quem faz), branco
  (dúvidas), névoa (contato).
- `/crm` — página do ProgrameAi CRM, produto próprio vendido por assinatura
  mensal. Usa o header e o rodapé da marca-mãe.
- `/agenda-cheia` — oferta para clínica de medicina estética, empacotada como
  **sub-marca com identidade própria** (escuro, champagne, serifado editorial).
  Header, rodapé e tokens próprios. Ver `identidade/agenda-cheia/design-guide.md`.

Âncora da home sempre com `/` na frente (`/#solucoes`), porque header e rodapé
também aparecem nas páginas de produto. Tudo centralizado em `src/lib/site.ts`.

## Onde vive o conteúdo

Copy e dados não ficam soltos no componente. Cada página tem uma fonte única:

- `src/lib/projetos.ts` — portfólio (alimenta a seção da home e o schema `ItemList`)
- `src/lib/crm.ts` — página do CRM
- `src/lib/agenda-cheia.ts` — página do Agenda Cheia
- `src/lib/duvidas.ts` — FAQ (seção visível e schema `FAQPage`)

## Honestidade no que vai pro ar

- **Portfólio rotula o vínculo real.** `natureza` distingue entrega para cliente,
  produto próprio e projeto pessoal. Nunca embaralhar: some na primeira pergunta
  de reunião.
- **Número só se for verificável e nosso.** Dado de operação de cliente
  (faturamento, volume diário) fica fora. Ver o checklist em
  `../identidade/projetos/dorado-da-sorte/apresentacao-portfolio.md`.
- **O CRM não promete o que ainda não faz.** Hoje não tem perfis de acesso (RBAC)
  nem multiempresa, e nenhuma linha da página sugere que tem. Quando existir,
  atualizar `src/lib/crm.ts`.
- **Nenhuma das duas páginas de produto mostra preço.** O fluxo comercial pede
  diagnóstico antes de orçamento e as âncoras de valor ainda estão em validação.
- **Publicidade médica tem regra.** A página do Agenda Cheia fala de conformidade
  com o CFM como cuidado de processo, nunca como garantia. Nada de promessa de
  resultado de procedimento.

## Print de tela, e a exceção à regra do mockup

`src/components/tela.tsx` é a única porta pra imagem de interface. Existe porque
no portfólio e na página de produto a captura **prova** que o sistema roda, e um
mockup desenhado provaria o contrário. Fora daí a regra do mockup em div continua
valendo.

Todo print vem de dados de demonstração, sem nome, telefone ou documento real.
Arquivos em `public/projetos/`, com largura e altura reais declaradas no dado.

## Posicionamento (regra que já foi violada uma vez)

O core da ProgrameAi é **sites, sistemas e automações** para qualquer negócio:
"que trazem cliente, organizam a operação e não caem quando você mais precisa".

- **Nicho é produto, não posicionamento.** Clínica de estética é uma oferta
  empacotada e ganha landing page própria dentro do site. Nunca modelar o site
  institucional em cima dela. O mesmo vale pra qualquer segmento futuro.
- **Nenhum mockup, título ou item de lista da home fala de um segmento.** Se
  aparecer "paciente", "clínica", "CFM" ou equivalente fora de uma LP de
  produto, está errado.
- **Domínio de atuação (fintech, healthtech) só na seção de perfil pessoal**, e
  como prova de que o fundador lida com software de peso e alta criticidade. Não
  é recorte de mercado da empresa.
- **Prova no hero é capacidade, não nicho:** tempo de experiência, projetos
  entregues, anos de SaaS em produção, código-fonte cedido. Métrica de usuário de
  um cliente específico não entra.
- **Não inventar número.** Nada de SLA, percentual de disponibilidade ou
  resultado que não foi medido. Promessa vazia queima a confiança que o resto do
  site constrói.

## Regras deste projeto

- **Cor nova entra em `globals.css` primeiro.** Nunca hex solto no componente,
  exceto dentro do canvas da malha, onde não dá pra ler token CSS.
- **Mockup de tela é feito com div, nunca imagem.** Ver `src/components/mockups.tsx`.
  Fica nítido em qualquer tela, pesa zero e não depende de print de cliente.
- **Copy lidera pelo resultado, engenharia é prova.** Regra em
  `../_memoria/preferencias.md`. Specs só depois do benefício, e só se aumentarem
  a confiança.
- **Sem travessão em texto nenhum.** Regra de marca.
- Todo efeito animado precisa respeitar `prefers-reduced-motion` e parar de
  consumir frame quando sai da viewport ou a aba fica oculta.
- FAQ tem fonte única em `src/lib/duvidas.ts`, que alimenta a seção visível e o
  schema `FAQPage`. Editar só lá.

## Pendências conhecidas

- **O case do Dorado da Sorte está publicado com nome, prints e link, mas a
  autorização por escrito do cliente ainda não veio.** Decisão do Edson, tomada
  com o risco na mesa. Pedir o ok e, no mesmo e-mail, um depoimento de 2 a 3
  frases. Ver `../identidade/projetos/dorado-da-sorte/apresentacao-portfolio.md` §9.
- **O CRM está em produção em `crm.programeai.com.br`, mas o produto é
  single-tenant.** Pra sustentar assinatura de verdade faltam multiempresa,
  perfis de acesso e cobrança recorrente automatizada. A página contorna isso
  vendendo instância dedicada e implantação, sem prometer o que não existe.
  Enquanto isso, cada novo assinante é uma instalação manual. Endereços de
  sistema em produção vivem em `apps`, em `src/lib/site.ts`.
- **O nome "Agenda Cheia" não passou por checagem de domínio, arroba e INPI.**
  A página já está no ar com ele. Checar antes de investir em divulgação.
- Falta imagem de Open Graph (`opengraph-image`) nas três rotas, hoje o metadata
  aponta pra nada.
- A serifada do Agenda Cheia é Playfair Display via `next/font`, e não a stack do
  sistema que o design-guide da sub-marca pede. Motivo em
  `src/app/agenda-cheia/layout.tsx`. Vale atualizar o design-guide.
- O endereço público do Mind Safe não está em `../_memoria/empresa.md`, então o
  card dele fica sem link. Confirmar a URL com o Edson.
- Sem seção de depoimento em nenhuma página. É a prova social que falta, e
  depende de pedir aos clientes.
