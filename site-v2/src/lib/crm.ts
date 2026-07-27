/*
  Conteúdo da página do ProgrameAi CRM. Fonte da copy:
  ../../identidade/projetos/crm/APRESENTACAO-PRODUTO.md

  Duas regras que valem pra tudo aqui:

  1. Cada afirmação corresponde a algo que o sistema faz hoje. O documento de
     origem avisa que ainda não existem perfis de acesso (RBAC) nem multiempresa,
     então nenhuma linha desta página promete isso. Quando existir, entra.
  2. Título lidera pelo resultado, na linguagem de quem toca a agência. A
     funcionalidade aparece nos itens, como razão pra acreditar.
     Regra em ../../_memoria/preferencias.md.
*/

export type Pilar = {
  n: string;
  rotulo: string;
  titulo: string;
  texto: string;
  itens: string[];
  imagem: string;
  alt: string;
  largura: number;
  altura: number;
};

/** Prints são de dados de demonstração. Nenhum nome, telefone ou documento real. */
const TELA = { largura: 1918, altura: 959 } as const;

export const pilares: Pilar[] = [
  {
    n: "01",
    rotulo: "Clientes e relacionamento",
    titulo: "Nunca mais depender da memória de alguém",
    texto:
      "Cada cliente com o cadastro completo, os contatos certos e todo o histórico de conversa registrado. Quem assumir o atendimento amanhã sabe exatamente onde a coisa parou.",
    itens: [
      "Ligação, reunião, e-mail e mensagem registrados numa linha de tempo por cliente",
      "Retorno agendado, pra nenhum follow-up ficar no esquecimento",
      "Origem do lead marcada, pra saber de onde vêm os melhores negócios",
    ],
    imagem: "/projetos/crm-clientes.png",
    alt: "Lista de clientes do ProgrameAi CRM, com telefone, status e origem do lead",
    ...TELA,
  },
  {
    n: "02",
    rotulo: "Pipeline de vendas",
    titulo: "Ver qual negócio está esfriando antes de perder",
    texto:
      "Um funil visual onde cada oportunidade tem valor, chance de fechar e previsão. Você arrasta o negócio de estágio com o mouse e enxerga o mês inteiro numa tela.",
    itens: [
      "Aviso de negócio parado tempo demais no mesmo estágio",
      "Motivo da perda registrado, que é o dado que melhora a próxima venda",
      "Estágios configuráveis, conforme o jeito que a sua agência vende",
    ],
    imagem: "/projetos/crm-pipeline.png",
    alt: "Funil de vendas em kanban no ProgrameAi CRM, com oportunidades por estágio e aviso de negócio esfriando",
    ...TELA,
  },
  {
    n: "03",
    rotulo: "Propostas",
    titulo: "Sempre saber qual versão o cliente recebeu",
    texto:
      "Proposta numerada, com itens de linha, total calculado e ciclo de vida do rascunho ao aceite. Mudou o escopo? Gera outra versão sem perder o histórico da anterior.",
    itens: [
      "Numeração sequencial automática, do tipo PROP-2026-0042",
      "Total, desconto, prazo e validade calculados no documento",
      "Ciclo completo: rascunho, enviada, em negociação, aceita ou recusada",
    ],
    imagem: "/projetos/crm-propostas.png",
    alt: "Lista de propostas do ProgrameAi CRM, com número, cliente, status e valor total",
    ...TELA,
  },
  {
    n: "04",
    rotulo: "Projetos e demandas",
    titulo: "Ganhou a venda? A entrega já começa organizada",
    texto:
      "O projeto nasce do negócio ganho, sem ninguém recadastrar nada. As tarefas vivem num quadro com prioridade, prazo e checklist, e cada pessoa vê as próprias demandas.",
    itens: [
      "Projeto criado a partir da venda ganha, sem retrabalho",
      "Quadro de tarefas com arrastar e soltar, do backlog ao concluído",
      "Visão de minhas demandas: o dia de cada pessoa numa tela só",
    ],
    imagem: "/projetos/crm-demandas.png",
    alt: "Quadro de demandas do ProgrameAi CRM, com tarefas por etapa, prioridade e prazo",
    ...TELA,
  },
  {
    n: "05",
    rotulo: "Financeiro",
    titulo: "Nenhuma mensalidade vencendo em silêncio",
    texto:
      "Contrato recorrente, parcelado ou à vista. As cobranças do período nascem sozinhas, o que passou do prazo é marcado como atrasado e o recebimento aceita valor parcial.",
    itens: [
      "Mensalidade de contrato recorrente gerada automaticamente",
      "Atraso sinalizado sem ninguém conferir planilha",
      "Baixa com valor, data e método reais, inclusive pagamento parcial",
    ],
    imagem: "/projetos/crm-financeiro.png",
    alt: "Tela de recebimentos do ProgrameAi CRM, com recebido, a receber, total em atraso e cobranças por vencimento",
    ...TELA,
  },
];

/** As cinco etapas do ciclo, na ordem natural do negócio de uma agência. */
export const ciclo = [
  { nome: "Clientes", texto: "quem é e o que já foi conversado" },
  { nome: "Pipeline", texto: "onde cada negócio está" },
  { nome: "Propostas", texto: "o que foi oferecido e por quanto" },
  { nome: "Projetos", texto: "o que precisa ser entregue" },
  { nome: "Financeiro", texto: "o que entra e quando" },
] as const;

export const dores = [
  "Lead esfriando sem ninguém perceber",
  "Duas versões da mesma proposta e nenhuma certeza de qual foi enviada",
  "Projeto começando sem saber de que venda ele nasceu",
  "Mensalidade e parcela vencendo e passando batido",
  "Nenhuma leitura real de quanto entra, quanto está previsto e quanto está atrasado",
] as const;

/** O que a primeira tela entrega em segundos. */
export const indicadores = [
  { nome: "MRR", texto: "a receita recorrente que se repete todo mês" },
  {
    nome: "Previsto × recebido",
    texto: "o que era esperado e o que de fato caiu na conta",
  },
  { nome: "Total em atraso", texto: "o dinheiro que já é seu e ainda não entrou" },
  { nome: "Taxa de conversão", texto: "aceitas divididas por decididas, em 90 dias" },
  { nome: "Funil por estágio", texto: "quanto valor existe em cada etapa da venda" },
  { nome: "Demandas em atraso", texto: "a entrega que passou do prazo combinado" },
] as const;

export const diferenciais = [
  {
    titulo: "O ciclo inteiro num sistema",
    texto:
      "Do lead ao recebimento, sem colar quatro ferramentas com fita adesiva e rezar pra nenhuma cair.",
  },
  {
    titulo: "A venda vira projeto sozinha",
    texto:
      "Fim do \"ganhamos, e agora quem abre o projeto?\". A entrega começa com o histórico da negociação dentro.",
  },
  {
    titulo: "Financeiro no automático",
    texto:
      "Cobrança do período gerada por rotina diária e atraso marcado sem ninguém abrir planilha.",
  },
  {
    titulo: "Proposta versionada",
    texto:
      "Cada revisão guarda a anterior. Sempre se sabe o que mudou e o que o cliente aceitou.",
  },
  {
    titulo: "Kanban de verdade",
    texto:
      "Funil e tarefas com arrastar e soltar, não lista estática que ninguém atualiza.",
  },
  {
    titulo: "Inteiro em português",
    texto:
      "Interface, mensagem e rótulo pensados pro jeito que se fala de negócio no Brasil.",
  },
] as const;

/** Sinais de solidez. Entram depois do benefício, nunca antes. */
export const seguranca = [
  "Entrada com Google e GitHub, além de e-mail e senha",
  "Redefinição de senha por link seguro, com prazo de expiração",
  "Proteção contra robô no acesso e limite de tentativas por requisição",
  "Sessão com renovação automática e logout que revoga o acesso de verdade",
] as const;

export const stack = ["React", "NestJS", "PostgreSQL", "Prisma"] as const;

/** O que a assinatura mensal cobre. Valor sai na conversa, não na página. */
export const assinatura = [
  "Acesso ao sistema completo, com os cinco módulos ligados",
  "Hospedagem, backup e monitoramento por nossa conta",
  "Implantação e carga inicial dos seus clientes e contratos",
  "Correções e melhorias que entram sem custo extra",
  "Suporte direto com quem construiu o sistema, no WhatsApp",
] as const;
