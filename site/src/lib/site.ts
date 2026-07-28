export const site = {
  nome: "ProgrameAi",
  dominio: "https://programeai.com.br",
  slogan: "Onde ideias viram produtos e produtos viram negócios",
  email: "atendimento@programeai.com",
  telefone: "+55 (84) 99939-8021",
  github: "https://github.com/Edsonalencar",
  instagram: "https://www.instagram.com/programeai/",
} as const;

/**
 * Perfis que confirmam a entidade fora do site. Alimentam o `sameAs` dos dados
 * estruturados, e é isso que faz um buscador (ou um modelo de linguagem) ligar
 * o site à mesma empresa que aparece em outro lugar.
 *
 * Regra pra entrar aqui: o perfil precisa existir, estar atualizado e apontar
 * de volta pro site. Link que não volta não confirma nada, e perfil abandonado
 * enfraquece a entidade em vez de reforçar.
 */
export const perfis = [site.github, site.instagram] as const;

/**
 * Rotas do site. Existir aqui evita string de caminho solta no componente, que
 * é o jeito clássico de um link quebrar sem ninguém perceber.
 *
 * As âncoras da home vêm com `/` na frente de propósito: o header e o rodapé
 * também aparecem nas páginas de produto, e `#solucoes` sozinho não sai de
 * /crm nem de /agenda-cheia.
 */
export const rotas = {
  home: "/",
  solucoes: "/#solucoes",
  produtos: "/#produtos",
  projetos: "/#projetos",
  processo: "/#processo",
  quemFaz: "/#quem-faz",
  duvidas: "/#duvidas",
  contato: "/#contato",
  crm: "/crm",
  agendaCheia: "/agenda-cheia",
} as const;

/**
 * Endereços de sistema em produção. Não são rotas do site, são os produtos
 * rodando de verdade, e é por isso que ficam separados: o link daqui vale como
 * prova, não como navegação.
 */
export const apps = {
  crm: "https://crm.programeai.com.br",
  crmLogin: "https://crm.programeai.com.br/login",
  /*
    Com `www` porque é o endereço canônico dos dois: o domínio sem `www`
    redireciona pra ele. Gravar o destino final poupa um salto de redirecionamento
    em cada clique e evita que o navegador descarte o `rel` no meio do caminho.
  */
  mindSafe: "https://www.mindsafe.com.br",
  fincat: "https://www.fincat.com.br",
} as const;

/** Monta o link do WhatsApp já com a mensagem de entrada, pra saber de onde veio o lead. */
export function whatsapp(mensagem: string) {
  return `https://wa.me/5584999398021?text=${encodeURIComponent(mensagem)}`;
}

export const cta = {
  principal: whatsapp("Olá, vim pelo site da ProgrameAi e quero conversar."),
  diagnostico: whatsapp(
    "Olá, vim pelo site da ProgrameAi e quero o diagnóstico gratuito.",
  ),
  site: whatsapp(
    "Olá, vim pelo site da ProgrameAi. Quero falar sobre site e presença no Google.",
  ),
  sistema: whatsapp(
    "Olá, vim pelo site da ProgrameAi. Quero falar sobre um sistema sob medida.",
  ),
  automacao: whatsapp(
    "Olá, vim pelo site da ProgrameAi. Quero falar sobre automação e atendimento.",
  ),
  crm: whatsapp(
    "Olá, vim pela página do ProgrameAi CRM e quero assinar. Pode me mostrar o sistema?",
  ),
  crmDemonstracao: whatsapp(
    "Olá, vim pela página do ProgrameAi CRM e quero ver uma demonstração.",
  ),
  agendaCheia: whatsapp(
    "Olá, vim pela página do Agenda Cheia. Tenho uma clínica de estética e quero o diagnóstico gratuito.",
  ),
} as const;

export const nav = [
  { href: rotas.solucoes, label: "Soluções" },
  { href: rotas.produtos, label: "Produtos" },
  { href: rotas.projetos, label: "Projetos" },
  { href: rotas.quemFaz, label: "Quem faz" },
  { href: rotas.duvidas, label: "Dúvidas" },
] as const;

/**
 * Os dois produtos empacotados. Cada um tem página própria e é a porta de
 * entrada de um público específico, então o dado vive num lugar só: alimenta o
 * bloco de produtos da home, o menu e o rodapé.
 */
export const produtos = [
  {
    href: rotas.agendaCheia,
    nome: "Agenda Cheia",
    publico: "Para clínicas de estética",
    promessa: "Agenda cheia e cadeira que não fica vazia por falta",
  },
  {
    href: rotas.crm,
    nome: "ProgrameAi CRM",
    publico: "Para agências e prestadores de serviço",
    promessa: "Do primeiro contato ao último boleto, num só sistema",
  },
] as const;
