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

- Sem menu de navegação no celular (só o CTA). Decidir se vale um menu.
- Falta imagem de Open Graph (`opengraph-image`), hoje o metadata aponta pra nada.
- Falta favicon com a marca, ainda é o do scaffold.
- O case do Dorado da Sorte não está no site: depende de autorização escrita do
  cliente, ver `../_memoria/empresa.md`.
