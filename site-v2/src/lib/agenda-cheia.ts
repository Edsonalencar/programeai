/*
  Conteúdo do Agenda Cheia, a oferta da ProgrameAi pra clínica de medicina
  estética. Fontes: ../../_memoria/oferta-clinica-estetica.md (escopo e degraus) e
  ../../identidade/agenda-cheia/design-guide.md (voz da sub-marca).

  Três cuidados que não são estilo, são risco:

  1. Nenhum preço na página. O fluxo comercial manda diagnosticar antes de orçar,
     e as âncoras de valor ainda estão sendo validadas com o mercado.
  2. Publicidade médica tem regra. A Resolução CFM 2.336/2023 restringe promessa
     de resultado, antes e depois indevido e autopromoção sensacionalista. Nada
     aqui promete resultado de procedimento, e o material fala de conformidade
     como cuidado no processo, nunca como garantia jurídica que não temos como dar.
  3. Dado de paciente é dado sensível de saúde. Toda menção a ficha, evolução e
     foto vem junto de consentimento e acesso restrito.
*/

export const provas = [
  { n: "5+", r: "anos construindo software de produção" },
  { n: "3+", r: "anos de SaaS de saúde no ar, sem parar" },
  { n: "164", r: "profissionais de saúde usando o que eu construí" },
  { n: "1", r: "parceiro para presença e sistema, não dois fornecedores" },
] as const;

export const dores = [
  {
    titulo: "A falta que ninguém avisou",
    texto:
      "O horário fica vazio, o dia já estava fechado pra outra paciente e aquela hora não volta. A cada mês, isso soma um valor que você provavelmente nunca parou pra calcular.",
  },
  {
    titulo: "A agenda que mora no WhatsApp",
    texto:
      "Confirmação, remarcação e encaixe todos no mesmo lugar onde chega mensagem de família. O horário existe, mas só na cabeça de quem está respondendo.",
  },
  {
    titulo: "A ficha em papel e a foto no celular",
    texto:
      "Anamnese em pasta, evolução em caderno e antes e depois na galeria do telefone. É o dado mais sensível da clínica no lugar mais frágil possível.",
  },
] as const;

export type Degrau = {
  n: string;
  nome: string;
  promessa: string;
  texto: string;
  itens: string[];
  prazo: string;
  destaque?: boolean;
};

export const degraus: Degrau[] = [
  {
    n: "01",
    nome: "Presença",
    promessa: "A clínica encontrada, e à altura do seu trabalho",
    texto:
      "Quem procura harmonização na sua cidade encontra você antes de encontrar a concorrência, e o que encontra tem a mesma qualidade do seu atendimento.",
    itens: [
      "Site da clínica com procedimentos, credenciais e contato",
      "Perfil no Google configurado pra aparecer na busca da sua região",
      "Link único da bio do Instagram, com agendamento por WhatsApp",
      "Texto e estrutura escritos com as regras de publicidade médica na mesa",
    ],
    prazo: "cerca de uma semana",
  },
  {
    n: "02",
    nome: "Sistema",
    promessa: "Fim da agenda no caos e da cadeira vazia por falta",
    texto:
      "A paciente marca sozinha, o lembrete confirma antes da consulta e a ficha de cada uma fica guardada onde deveria estar. Você volta a cuidar de gente em vez de administrar mensagem.",
    itens: [
      "Agendamento online ligado ao site e ao link da bio",
      "Lembrete e confirmação automáticos por WhatsApp, contra a falta",
      "Catálogo de procedimentos e pacotes",
      "Ficha de anamnese e evolução digital de cada paciente",
      "Termo de consentimento com registro de assinatura",
      "Galeria de antes e depois com consentimento e acesso restrito",
      "Relatório de comparecimento, falta e procedimento mais procurado",
    ],
    prazo: "de três a seis semanas, conforme o escopo",
    destaque: true,
  },
  {
    n: "03",
    nome: "Acompanhamento",
    promessa: "Um sistema que continua funcionando depois da entrega",
    texto:
      "Sistema de clínica é infraestrutura, não enfeite. O plano mensal existe pra que ele não vire problema seu quando alguma coisa mudar, e alguma coisa sempre muda.",
    itens: [
      "Hospedagem, backup e monitoramento por nossa conta",
      "Manutenção e correção sem custo por chamado",
      "Pequenas evoluções todo mês, conforme a clínica cresce",
      "Suporte direto no WhatsApp com quem construiu o sistema",
    ],
    prazo: "mensal, começando junto com a entrega",
  },
];

/** O fosso da oferta: o que afasta o freela genérico desse nicho. */
export const cuidados = [
  {
    titulo: "Publicidade médica com a regra na mesa",
    texto:
      "A Resolução CFM 2.336/2023 define o que pode e o que não pode na divulgação médica: promessa de resultado, antes e depois fora de contexto, autopromoção sensacionalista. O seu site é escrito com essas restrições consideradas desde a primeira linha, não corrigidas depois de um problema.",
  },
  {
    titulo: "Dado de paciente tratado como dado de saúde",
    texto:
      "Ficha, evolução e foto de paciente são dado sensível pela LGPD. Consentimento explícito, acesso restrito e armazenamento seguro não são item de contrato aqui, são como o sistema é construído. É o que eu já faço há três anos num SaaS de saúde em produção.",
  },
  {
    titulo: "Um parceiro, não um fornecedor que desaparece",
    texto:
      "Site, agendamento e automação saem da mesma mão, então nada fica no vão entre dois fornecedores culpando um ao outro. E depois da entrega a conversa continua, porque a sua reputação passou a depender disso.",
  },
] as const;

export const passos = [
  {
    n: "01",
    titulo: "Conversa de diagnóstico",
    texto:
      "Quinze minutos pra entender como a agenda funciona hoje, quantas faltas acontecem por mês e o que isso está custando. Gratuita e sem compromisso.",
  },
  {
    n: "02",
    titulo: "Proposta de uma página",
    texto:
      "Escopo fechado, prazo e valor, sem letra miúda e sem cobrança por hora. Você escolhe o degrau que faz sentido pro momento da clínica.",
  },
  {
    n: "03",
    titulo: "Entrega e treinamento",
    texto:
      "O sistema entra no ar e eu te mostro como usar, na prática. Depois disso o acompanhamento mensal assume, pra você nunca ficar sozinha com um problema técnico.",
  },
] as const;
