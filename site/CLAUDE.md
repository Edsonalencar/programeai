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

## Captação de lead

A home usa **quiz de qualificação**, o Agenda Cheia ainda usa formulário.

Arquivos e papéis:

- `src/lib/quiz.ts` — as perguntas, a ordem e a lógica de diagnóstico. **O
  cabeçalho do arquivo explica por que cada pergunta está na posição em que
  está. Ler antes de mexer.**
- `src/lib/leads.ts` — contrato do contato: campos por origem, limites e
  validação. Também o tipo do estado do formulário.
- `src/app/acoes/leads.ts` — a Server Action. Arquivo `"use server"` só exporta
  função assíncrona, por isso o tipo e o `ESTADO_INICIAL` moram em `leads.ts`.
- `src/lib/entrega-lead.ts` — para onde o lead vai, e o contrato do payload.
- `src/components/quiz-lead.tsx` — o quiz da home.
- `src/components/formulario-lead.tsx` — o formulário, hoje só do Agenda Cheia.

### Por que quiz e não formulário

Formulário pede dado e devolve "aguarde contato": quem preenche paga um custo e
não recebe nada. O quiz devolve a leitura do cenário, então quem chega do outro
lado já se reconheceu num diagnóstico em vez de ter virado só um contato.

A estrutura é a **Conversa de Qualificação** de `../_memoria/principios-comerciais.md`
(Pilar 2, Blair Enns) automatizada. As três regras dele que estão codificadas:

- **Diagnosticar antes de prescrever.** O passo 3 pergunta o que a inércia custa,
  antes de qualquer menção a solução ou preço. É a Conversa de Valor, e é o que
  ancora o orçamento em resultado em vez de em tabela.
- **Falar de dinheiro cedo e sem constrangimento.** A faixa de investimento é
  perguntada, com a razão dita na tela, e sempre com a saída "não sei ainda".
- **Moderar o entusiasmo.** Quem responde "só pesquisando" não recebe convite pra
  reunião nem botão de WhatsApp no resultado. Empurrar call em quem não pediu
  queima a autoridade que o diagnóstico acabou de construir. Isso é a função do
  campo `tom` no `Diagnostico`.

### Regras que valem manter

- **A ordem das perguntas é a estratégia, não arrumação.** Dinheiro depois de
  custo, contato por último. Trocar a ordem desmonta a lógica: ver o cabeçalho de
  `src/lib/quiz.ts`.
- **Só nome e WhatsApp são obrigatórios.** Campo obrigatório a mais é gente que
  desiste no meio.
- **Validar sempre no servidor.** Server Action é um POST público contra a rota.
  As respostas do quiz chegam como JSON e passam por `sanitizarRespostas`, que
  aceita só id de pergunta e valor de opção que existem no arquivo.
- **O lead viaja em dois formatos.** `qualificacao` em código, pra relatório, e
  `resumo` por extenso, pro minuto antes de ligar pro cliente. Quem atende não
  vai decifrar `{"custo":["folha"]}`.
- **Erro nunca é só cor.** Borda, `aria-invalid` e a frase escrita embaixo. O
  token `alerta` (e `ac-alerta`) existe só pra isso, nunca como cor de marca.
- **Cada troca de passo reenquadra o cartão e move o foco pro título.** Sem o
  reenquadramento a pessoa aterrissa no meio da pergunta seguinte e parece que a
  página pulou. Sem o foco, quem usa teclado ou leitor de tela não é avisado de
  que a pergunta mudou.
- **WhatsApp continua na página, como atalho abaixo do quiz.** Quem tem pressa
  não deve ser obrigado a responder seis perguntas.
- **O quiz depende de JavaScript.** `useActionState` é o que mostra erro por
  campo e o diagnóstico. Se um dia isso pesar, o caminho é aceitar o POST sem
  estado e redirecionar pra uma página de resultado.

### Destino do lead

`entregarLead` escolhe em cascata, e a cascata é o que segura a falha:

1. **ProgrameAi CRM**, com `CRM_LEADS_URL` e `CRM_LEADS_TOKEN`. É o destino
   definitivo: lead da ProgrameAi nasce no sistema da ProgrameAi.
2. **Webhook genérico**, com `LEADS_WEBHOOK_URL`. Recebe o mesmo JSON e serve de
   ponte pro que estiver à mão, sem este código conhecer fornecedor nenhum.
3. **Registro no log**, prefixo `[lead]`, sempre. Rede de segurança, não destino.

O corpo enviado é o tipo `PayloadLead`, e é ele o contrato que o endpoint do CRM
precisa aceitar quando existir. Variáveis em `.env.example`, nenhuma
`NEXT_PUBLIC_`: tudo é lido dentro da ação e não chega ao navegador.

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
- **O formulário de captação está no ar sem destino definitivo.** O CRM ainda não
  expõe endpoint de ingestão de lead, então a cascata em `src/lib/entrega-lead.ts`
  está escrita e testada mas nenhuma variável está preenchida. Enquanto isso o
  lead só existe no log do servidor, com prefixo `[lead]`, e isso depende de
  alguém ir ler o log. Duas saídas, em ordem de preferência: expor o endpoint no
  CRM (é o destino que a página vende) ou, se demorar, apontar
  `LEADS_WEBHOOK_URL` pra qualquer relay hoje mesmo.
- **Sem limite de envio por origem.** Nada impede a mesma pessoa (ou um robô que
  passe da armadilha) de mandar cem leads. A armadilha resolve robô simples e é o
  que existe hoje; se aparecer spam de verdade, o lugar de tratar é na ação.
- **O Agenda Cheia continua com formulário, e a home já não tem.** As duas páginas
  divergiram de propósito, porque o quiz foi decidido só pra ProgrameAi. Levar o
  quiz pra lá é uma decisão em aberto: as perguntas seriam outras (faltas no mês,
  procedimentos, número de profissionais). Enquanto isso `formulario-lead.tsx`
  mantém o tema `site` sem uso.
- **Não existe medição de abandono do quiz.** Não dá pra saber em qual passo as
  pessoas desistem, que é justamente o dado que diria se seis perguntas são
  demais. Um evento por passo respondido resolveria, e depende de escolher a
  ferramenta de analytics.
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
