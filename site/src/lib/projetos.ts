import { apps, rotas } from "@/lib/site";

/*
  Projetos que a ProgrameAi mostra. Fonte única: alimenta a seção da home e o
  schema `ItemList` de page.tsx.

  Duas regras de honestidade, porque portfólio inflado é a coisa mais fácil de
  desmontar numa conversa de venda:

  1. `natureza` diz o vínculo real. Entrega de cliente, produto próprio e
     projeto pessoal aparecem rotulados, nunca embaralhados como se tudo fosse
     trabalho contratado.
  2. Número só entra se for verificável e nosso. Dado de operação de cliente
     (faturamento, volume diário) fica fora, conforme
     ../../identidade/projetos/dorado-da-sorte/apresentacao-portfolio.md.
*/

export type Projeto = {
  slug: string;
  nome: string;
  natureza: "Entrega para cliente" | "Produto próprio" | "Projeto pessoal";
  categoria: string;
  periodo: string;
  /** Uma linha, o que o projeto resolve. Aparece no card. */
  resumo: string;
  /** Provas curtas e verificáveis. Duas ou três, não mais. */
  destaques: string[];
  stack: string[];
  imagem: string;
  /**
   * Dimensões reais do arquivo em public/projetos. Não é enfeite: é o que
   * reserva a altura certa antes da imagem chegar. Proporção chutada faz a
   * página pular no carregamento.
   */
  largura: number;
  altura: number;
  /** Descrição da imagem pra quem não vê a tela. */
  alt: string;
  /** Página do produto no site, quando existe. */
  interno?: string;
  /** Endereço público do projeto, quando existe. */
  externo?: string;
  externoRotulo?: string;
};

export const projetos: Projeto[] = [
  {
    slug: "dorado-da-sorte",
    nome: "Dorado da Sorte",
    natureza: "Entrega para cliente",
    categoria: "Plataforma web sob medida",
    periodo: "Julho de 2026 · em produção",
    resumo:
      "Plataforma de sorteios que gera, imprime e valida bilhetes: número único garantido pelo banco de dados, código antifraude por bilhete e conferência pública por QR Code.",
    destaques: [
      "Tiragem de 10 mil bilhetes gerada em lote, com número repetido impossível por construção",
      "PDF pronto pra gráfica saindo do próprio sistema, sem depender de designer a cada campanha",
      "Da primeira linha de código à entrega em produção: uma semana",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Playwright",
      "Docker",
      "WhatsApp API",
    ],
    imagem: "/projetos/dorado-da-sorte.png",
    largura: 1919,
    altura: 926,
    alt: "Painel administrativo do Dorado da Sorte, com a marca em preto e dourado e a tela de acesso",
    externo: "https://doradodasorte.com.br",
    externoRotulo: "doradodasorte.com.br",
  },
  {
    slug: "programeai-crm",
    nome: "ProgrameAi CRM",
    natureza: "Produto próprio",
    categoria: "Sistema de gestão comercial",
    periodo: "Em produção · por assinatura",
    resumo:
      "O CRM que acompanha a agência do primeiro contato ao último boleto: clientes, funil, propostas, projetos e financeiro conversando entre si.",
    destaques: [
      "Venda ganha abre o projeto sozinha, sem retrabalho de cadastro",
      "Mensalidade de contrato recorrente gerada automaticamente, atraso sinalizado na hora",
      "Funil e tarefas em kanban de verdade, com arrastar e soltar",
    ],
    stack: ["React", "NestJS", "PostgreSQL", "Prisma"],
    imagem: "/projetos/crm-dashboard.png",
    largura: 1918,
    altura: 959,
    alt: "Dashboard do ProgrameAi CRM, com indicadores comerciais e o funil de oportunidades por estágio",
    interno: rotas.crm,
    externo: apps.crm,
    externoRotulo: "crm.programeai.com.br",
  },
  {
    slug: "mind-safe",
    nome: "Mind Safe",
    natureza: "Produto próprio",
    categoria: "SaaS de gestão para psicólogos",
    periodo: "Desde 2022 · em produção",
    resumo:
      "SaaS de gestão de clínica para psicólogos, do qual sou co-fundador técnico: agenda, atendimento online, financeiro e automação de WhatsApp.",
    destaques: [
      "Mais de três anos ininterruptos em produção, com 164 psicólogos ativos",
      "Dado sensível de saúde tratado como tal: autenticação com Keycloak, controle de acesso e LGPD na prática",
      "Publicação automatizada em servidor próprio, com CI/CD desenhado de ponta a ponta",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "Keycloak",
      "PostgreSQL",
      "React",
      "Docker",
      "GitHub Actions",
    ],
    imagem: "/projetos/mind-safe.png",
    largura: 1919,
    altura: 922,
    alt: "Página inicial do Mind Safe, SaaS de gestão de clínica para psicólogos",
    /*
      Sem `externo` de propósito: o endereço público do Mind Safe não está
      registrado em _memoria/empresa.md e link de produto não se adivinha.
      Quando o Edson confirmar a URL, ela entra aqui.
    */
  },
  {
    slug: "fincat",
    nome: "FinCat",
    natureza: "Projeto pessoal",
    categoria: "IA aplicada a finanças pessoais",
    periodo: "Desde 2025",
    resumo:
      "Motor que lê mensagem informal de WhatsApp e devolve lançamento financeiro estruturado, com projeção de como o mês vai fechar antes de ele acabar.",
    destaques: [
      "Modelo de linguagem transformando texto solto em dado confiável, dentro do ecossistema Spring",
      "Arquitetura limpa e SOLID, para trocar o provedor de IA sem reescrever o sistema",
    ],
    stack: ["Java", "Spring Boot", "LLMs", "PostgreSQL"],
    imagem: "/projetos/fincat.png",
    largura: 1919,
    altura: 922,
    alt: "Página inicial do FinCat, com projeção de fechamento do mês e lançamentos registrados por WhatsApp",
  },
];
