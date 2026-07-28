/*
  Gera o quadro do funil da ProgrameAi em formato .excalidraw.

  Script e não JSON escrito à mão porque o layout é aritmética: caixa, texto e
  seta se posicionam por cálculo, e mexer numa medida não pode obrigar a
  reescrever cem coordenadas.

  Paleta = identidade/design-guide.md.
*/
import { writeFileSync } from "node:fs";

const TEAL = "#0E7C7B";
const TINTA = "#0B1220";
const MUTED = "#6B7280";
const BORDA = "#E5E7EB";
const NEVOA = "#f5f6f8";
const TEAL_CLARO = "#e6f2f1";
const ALERTA = "#B42318";
const ALERTA_CLARO = "#fdf0ef";

/* PRNG com semente: mesma entrada, mesmo arquivo. Diff limpo ao regerar. */
let semente = 20260727;
function aleatorio() {
  semente = (semente * 1103515245 + 12345) % 2147483648;
  return semente;
}

let n = 0;
const elementos = [];

function base(tipo, x, y, width, height, extra = {}) {
  n += 1;
  return {
    id: `funil-${n}`,
    type: tipo,
    x,
    y,
    width,
    height,
    angle: 0,
    strokeColor: TINTA,
    backgroundColor: "transparent",
    fillStyle: "solid",
    strokeWidth: 1,
    strokeStyle: "solid",
    roughness: 0,
    opacity: 100,
    groupIds: [],
    frameId: null,
    roundness: null,
    seed: aleatorio(),
    version: 1,
    versionNonce: aleatorio(),
    isDeleted: false,
    boundElements: null,
    updated: 1,
    link: null,
    locked: false,
    ...extra,
  };
}

function caixa(x, y, w, h, opcoes = {}) {
  const el = base("rectangle", x, y, w, h, {
    strokeColor: opcoes.borda ?? BORDA,
    backgroundColor: opcoes.fundo ?? "transparent",
    strokeWidth: opcoes.espessura ?? 1,
    strokeStyle: opcoes.traco ?? "solid",
    roundness: { type: 3 },
  });
  elementos.push(el);
  return el;
}

/*
  Largura estimada do texto. O Excalidraw guarda a medida no arquivo, mas
  redesenha pela fonte: erro de alguns pixels afeta só a caixa de seleção.
  0.55em é a média de uma sans em caixa mista.
*/
function larguraDe(linhas, tamanho) {
  const maior = linhas.reduce((a, l) => Math.max(a, l.length), 0);
  return Math.ceil(maior * tamanho * 0.55);
}

function texto(x, y, conteudo, opcoes = {}) {
  const tamanho = opcoes.tamanho ?? 14;
  const linhas = conteudo.split("\n");
  const alturaLinha = 1.25;
  const largura = opcoes.largura ?? larguraDe(linhas, tamanho);
  const el = base("text", x, y, largura, Math.ceil(linhas.length * tamanho * alturaLinha), {
    strokeColor: opcoes.cor ?? TINTA,
    text: conteudo,
    originalText: conteudo,
    fontSize: tamanho,
    fontFamily: 2, // sans, e não a manuscrita: a marca é minimalista premium
    textAlign: opcoes.alinhamento ?? "left",
    verticalAlign: "top",
    containerId: null,
    lineHeight: alturaLinha,
    autoResize: true,
  });
  elementos.push(el);
  return el;
}

/** Texto centrado num intervalo horizontal. */
function textoCentrado(cx, y, conteudo, opcoes = {}) {
  const tamanho = opcoes.tamanho ?? 14;
  const largura = opcoes.largura ?? larguraDe(conteudo.split("\n"), tamanho);
  return texto(cx - largura / 2, y, conteudo, {
    ...opcoes,
    largura,
    alinhamento: "center",
  });
}

function seta(x1, y1, x2, y2, opcoes = {}) {
  const el = base("arrow", x1, y1, x2 - x1, y2 - y1, {
    strokeColor: opcoes.cor ?? MUTED,
    strokeStyle: opcoes.traco ?? "solid",
    roundness: { type: 2 },
    points: [
      [0, 0],
      [x2 - x1, y2 - y1],
    ],
    lastCommittedPoint: null,
    startBinding: null,
    endBinding: null,
    startArrowhead: null,
    endArrowhead: "arrow",
    elbowed: false,
  });
  elementos.push(el);
  return el;
}

function linha(x1, y1, x2, y2, cor = BORDA) {
  elementos.push(
    base("line", x1, y1, x2 - x1, y2 - y1, {
      strokeColor: cor,
      roundness: { type: 2 },
      points: [
        [0, 0],
        [x2 - x1, y2 - y1],
      ],
      lastCommittedPoint: null,
      startBinding: null,
      endBinding: null,
      startArrowhead: null,
      endArrowhead: null,
    }),
  );
}

function tituloDeSecao(x, y, numero, titulo, apoio) {
  texto(x, y, numero, { tamanho: 14, cor: TEAL });
  texto(x + 34, y - 4, titulo, { tamanho: 24 });
  if (apoio) texto(x + 34, y + 26, apoio, { tamanho: 14, cor: MUTED });
}

/* ------------------------------------------------------------------ */
/* Cabeçalho                                                           */
/* ------------------------------------------------------------------ */

const X0 = 0;
texto(X0, 0, "PROGRAMEAI", { tamanho: 13, cor: TEAL });
texto(X0, 24, "O funil, do primeiro contato ao plano mensal", { tamanho: 38 });
texto(X0, 82, "Como o contato vira cliente, e quantos contatos são necessários para isso.", {
  tamanho: 17,
  cor: MUTED,
});
texto(X0, 110, "A jornada é o que o cliente vive. O funil é o que você opera para acompanhar essa jornada.", {
  tamanho: 17,
  cor: MUTED,
});
linha(X0, 156, 1520, 156);

/* ------------------------------------------------------------------ */
/* 1. As cinco etapas                                                  */
/* ------------------------------------------------------------------ */

tituloDeSecao(X0, 196, "01", "As cinco etapas", "O que cada uma faz, e quem faz.");

const ETAPAS = [
  {
    titulo: "Atrair",
    funcao: "Ser encontrado e lembrado",
    como: "Carrossel, Google Meu\nNegócio, SEO do site",
    quem: "Depende de você publicar",
    auto: false,
  },
  {
    titulo: "Capturar",
    funcao: "Virar contato identificável",
    como: "Quiz da home, formulário,\nWhatsApp",
    quem: "Automático",
    auto: true,
  },
  {
    titulo: "Qualificar",
    funcao: "Separar quem está pronto",
    como: "O próprio quiz, no campo\nque define o tom",
    quem: "Automático",
    auto: true,
  },
  {
    titulo: "Converter",
    funcao: "Diagnóstico e fechamento",
    como: "WhatsApp e conversa\nde quinze minutos",
    quem: "É você",
    auto: false,
  },
  {
    titulo: "Reter e expandir",
    funcao: "Mensalidade e indicação",
    como: "Encerramento do projeto\ne relatório mensal",
    quem: "É você",
    auto: false,
  },
];

const ETAPA_L = 280;
const ETAPA_A = 168;
const ETAPA_GAP = 30;
const ETAPA_Y = 262;

ETAPAS.forEach((etapa, i) => {
  const x = X0 + i * (ETAPA_L + ETAPA_GAP);
  caixa(x, ETAPA_Y, ETAPA_L, ETAPA_A, {
    fundo: etapa.auto ? TEAL_CLARO : "#ffffff",
    borda: etapa.auto ? TEAL : BORDA,
  });
  texto(x + 20, ETAPA_Y + 18, `0${i + 1}`, { tamanho: 12, cor: TEAL });
  texto(x + 20, ETAPA_Y + 38, etapa.titulo, { tamanho: 20 });
  texto(x + 20, ETAPA_Y + 68, etapa.funcao, { tamanho: 13, cor: TINTA });
  texto(x + 20, ETAPA_Y + 92, etapa.como, { tamanho: 13, cor: MUTED });
  texto(x + 20, ETAPA_Y + 136, etapa.quem, {
    tamanho: 12,
    cor: etapa.auto ? TEAL : MUTED,
  });

  if (i < ETAPAS.length - 1) {
    seta(x + ETAPA_L + 6, ETAPA_Y + ETAPA_A / 2, x + ETAPA_L + ETAPA_GAP - 6, ETAPA_Y + ETAPA_A / 2);
  }
});

texto(X0, ETAPA_Y + ETAPA_A + 22, "A rodada de hoje costurou as etapas 02, 03 e 04: o lead capturado deixou de morrer num log e passou a te chamar no celular.", {
  tamanho: 14,
  cor: MUTED,
});

/* ------------------------------------------------------------------ */
/* 2. O caminho de um lead                                             */
/* ------------------------------------------------------------------ */

const CAMINHO_Y = 560;
tituloDeSecao(X0, CAMINHO_Y, "02", "O caminho de um lead", "O que acontece hoje, na ordem em que acontece.");

const PASSOS = [
  { titulo: "Responde o quiz", apoio: "Seis perguntas: o custo\nvem antes do preço", auto: true },
  { titulo: "Recebe a leitura", apoio: "Na tela e por e-mail,\nse deixou o endereço", auto: true },
  { titulo: "CRM abre o cadastro", apoio: "Cliente LEAD, contato\nprincipal e a nota", auto: true },
  { titulo: "Seu celular apita", apoio: "Com o cenário que o\nquiz identificou", auto: true },
  { titulo: "Você responde", apoio: "WhatsApp e conversa\nde diagnóstico", auto: false },
  { titulo: "Proposta e fechamento", apoio: "Três opções, formalizadas\nem uma página", auto: false },
];

const PASSO_L = 224;
const PASSO_A = 130;
const PASSO_GAP = 36;
const PASSO_Y = CAMINHO_Y + 66;

PASSOS.forEach((passo, i) => {
  const x = X0 + i * (PASSO_L + PASSO_GAP);
  caixa(x, PASSO_Y, PASSO_L, PASSO_A, {
    fundo: passo.auto ? TEAL_CLARO : "#ffffff",
    borda: passo.auto ? TEAL : TINTA,
  });
  texto(x + 18, PASSO_Y + 20, `${i + 1}`, { tamanho: 12, cor: passo.auto ? TEAL : MUTED });
  texto(x + 18, PASSO_Y + 42, passo.titulo, { tamanho: 16 });
  texto(x + 18, PASSO_Y + 74, passo.apoio, { tamanho: 12, cor: MUTED });

  if (i < PASSOS.length - 1) {
    seta(x + PASSO_L + 6, PASSO_Y + PASSO_A / 2, x + PASSO_L + PASSO_GAP - 6, PASSO_Y + PASSO_A / 2);
  }
});

/* Legenda dos dois tipos de passo. */
const LEGENDA_Y = PASSO_Y + PASSO_A + 26;
caixa(X0, LEGENDA_Y, 16, 16, { fundo: TEAL_CLARO, borda: TEAL });
texto(X0 + 26, LEGENDA_Y + 1, "Roda sozinho", { tamanho: 13, cor: MUTED });
caixa(X0 + 170, LEGENDA_Y, 16, 16, { fundo: "#ffffff", borda: TINTA });
texto(X0 + 196, LEGENDA_Y + 1, "Depende de você, e deve depender", { tamanho: 13, cor: MUTED });

/* Desvio de quem só está pesquisando. */
const DESVIO_Y = PASSO_Y + PASSO_A + 74;
const DESVIO_X = X0 + 3 * (PASSO_L + PASSO_GAP);
seta(DESVIO_X + PASSO_L / 2, PASSO_Y + PASSO_A + 6, DESVIO_X + PASSO_L / 2, DESVIO_Y - 6, {
  traco: "dashed",
});
caixa(DESVIO_X, DESVIO_Y, 560, 96, { fundo: NEVOA, borda: BORDA, traco: "dashed" });
texto(DESVIO_X + 20, DESVIO_Y + 18, "Se marcou \"só pesquisando\"", { tamanho: 15, cor: TEAL });
texto(DESVIO_X + 20, DESVIO_Y + 44, "Entra na régua quinzenal e não recebe convite para reunião. Empurrar\nquem está estudando queima a autoridade que o diagnóstico construiu.", {
  tamanho: 13,
  cor: MUTED,
});

/* ------------------------------------------------------------------ */
/* 3. Três entradas, um só CRM                                         */
/* ------------------------------------------------------------------ */

const ENTRADA_Y = 1010;
tituloDeSecao(X0, ENTRADA_Y, "03", "Três entradas, um só CRM", "A origem fica gravada como tag no cadastro.");

const ENTRADAS = [
  { titulo: "Home da ProgrameAi", apoio: "Entrada larga, qualquer\nnegócio, qualificada pelo quiz" },
  { titulo: "Agenda Cheia", apoio: "Entrada estreita, clínica de\nestética, ainda com formulário" },
  { titulo: "Página do CRM", apoio: "Entrada de produto, quem\nquer assinar o sistema" },
];

const ENT_L = 300;
const ENT_A = 104;
const ENT_Y = ENTRADA_Y + 72;

ENTRADAS.forEach((entrada, i) => {
  const y = ENT_Y + i * (ENT_A + 22);
  caixa(X0, y, ENT_L, ENT_A, { borda: BORDA, fundo: "#ffffff" });
  texto(X0 + 18, y + 20, entrada.titulo, { tamanho: 16 });
  texto(X0 + 18, y + 48, entrada.apoio, { tamanho: 12, cor: MUTED });
  seta(X0 + ENT_L + 8, y + ENT_A / 2, X0 + ENT_L + 150, ENT_Y + 190);
});

caixa(X0 + 470, ENT_Y + 96, 380, 190, { fundo: TEAL_CLARO, borda: TEAL, espessura: 2 });
texto(X0 + 496, ENT_Y + 122, "CRM ProgrameAi", { tamanho: 22 });
texto(X0 + 496, ENT_Y + 156, "Cliente com status LEAD, contato\nprincipal e a nota com o cenário.\nTelefone repetido não abre segundo\ncadastro: empilha no que existe.", {
  tamanho: 13,
  cor: TINTA,
});

caixa(X0 + 900, ENT_Y + 96, 460, 190, { fundo: "#ffffff", borda: BORDA });
texto(X0 + 926, ENT_Y + 122, "O que isso te dá em três meses", { tamanho: 16, cor: TEAL });
texto(X0 + 926, ENT_Y + 152, "A resposta para a pergunta que hoje você não\nconsegue responder: qual entrada traz cliente que\nfecha e qual traz curioso. Hoje você tem a\ninstrumentação. O histórico começa agora.", {
  tamanho: 13,
  cor: MUTED,
});
seta(X0 + 858, ENT_Y + 190, X0 + 892, ENT_Y + 190);

/* ------------------------------------------------------------------ */
/* 4. A aritmética                                                     */
/* ------------------------------------------------------------------ */

const MAT_Y = 1500;
tituloDeSecao(X0, MAT_Y, "04", "A aritmética do funil", "O que é preciso no topo para fechar dois projetos por mês.");

const NIVEIS = [
  { largura: 700, valor: "100", rotulo: "visitas qualificadas no site", taxa: "8 a 12% respondem o quiz" },
  { largura: 560, valor: "10", rotulo: "leads capturados", taxa: "50 a 60% viram conversa, e isso é tempo de resposta" },
  { largura: 440, valor: "6", rotulo: "conversas no WhatsApp", taxa: "50% aceitam o diagnóstico" },
  { largura: 330, valor: "3", rotulo: "diagnósticos de quinze minutos", taxa: "50 a 70% recebem proposta" },
  { largura: 240, valor: "2", rotulo: "propostas enviadas", taxa: "50% fecham" },
  { largura: 170, valor: "1", rotulo: "projeto fechado", taxa: null },
];

const CX = X0 + 350;
const NIVEL_A = 66;
const NIVEL_GAP = 54;
let nivelY = MAT_Y + 76;

NIVEIS.forEach((nivel, i) => {
  const x = CX - nivel.largura / 2;
  const ultimo = i === NIVEIS.length - 1;
  caixa(x, nivelY, nivel.largura, NIVEL_A, {
    fundo: ultimo ? TEAL : TEAL_CLARO,
    borda: TEAL,
    espessura: ultimo ? 2 : 1,
  });
  textoCentrado(CX, nivelY + 12, nivel.valor, {
    tamanho: 22,
    cor: ultimo ? "#ffffff" : TINTA,
  });
  textoCentrado(CX, nivelY + 40, nivel.rotulo, {
    tamanho: 12,
    cor: ultimo ? "#ffffff" : MUTED,
  });

  if (nivel.taxa) {
    seta(CX, nivelY + NIVEL_A + 6, CX, nivelY + NIVEL_A + NIVEL_GAP - 6, { cor: TEAL });
    texto(CX + 24, nivelY + NIVEL_A + 14, nivel.taxa, { tamanho: 13, cor: MUTED });
  }
  nivelY += NIVEL_A + NIVEL_GAP;
});

/* Leitura, ao lado do funil. */
const LEITURA_X = X0 + 800;
const LEITURA_Y = MAT_Y + 76;
caixa(LEITURA_X, LEITURA_Y, 560, 300, { fundo: NEVOA, borda: BORDA });
texto(LEITURA_X + 26, LEITURA_Y + 24, "O que essa conta mostra", { tamanho: 18 });

const LEITURAS = [
  "Dois projetos por mês pedem cerca de 200 visitas\nqualificadas, ou 20 leads. Não é volume de audiência,\né volume de intenção.",
  "O maior vazamento está entre lead e conversa, e ele se\nresolve com tempo de resposta, não com mais tráfego.\nFoi por isso que a notificação instantânea veio primeiro.",
  "Os percentuais são premissa, não medição. Depois de uns\nvinte leads reais, troque por número seu e o funil vira\nferramenta de decisão em vez de estimativa.",
];

LEITURAS.forEach((item, i) => {
  const y = LEITURA_Y + 62 + i * 80;
  caixa(LEITURA_X + 26, y + 5, 8, 8, { fundo: TEAL, borda: TEAL });
  texto(LEITURA_X + 48, y, item, { tamanho: 13, cor: TINTA });
});

/*
  O gargalo apontado no próprio desenho. A maior perda percentual não está no
  topo, e um quadro de funil que não mostra isso empurra a leitura errada, que é
  "preciso de mais tráfego".
*/
const GARGALO_Y = LEITURA_Y + 336;
caixa(LEITURA_X, GARGALO_Y, 560, 148, { fundo: "#ffffff", borda: TEAL, espessura: 2 });
texto(LEITURA_X + 26, GARGALO_Y + 24, "O gargalo é aqui", { tamanho: 20, cor: TEAL });
texto(LEITURA_X + 26, GARGALO_Y + 60, "Entre o lead capturado e a conversa. Um lead respondido em\nminutos e um respondido no dia seguinte são negócios diferentes:\nno intervalo, ele já perguntou a um colega e já viu outro nome.\nSe resolve com tempo de resposta, não com mais tráfego.", {
  tamanho: 13,
  cor: TINTA,
});
seta(LEITURA_X - 12, GARGALO_Y + 40, CX + 360, MAT_Y + 292, { cor: TEAL });

/* ------------------------------------------------------------------ */
/* 5. Onde o dinheiro entra                                            */
/* ------------------------------------------------------------------ */

const DINHEIRO_Y = MAT_Y + 76 + NIVEIS.length * (NIVEL_A + NIVEL_GAP) + 40;
tituloDeSecao(X0, DINHEIRO_Y, "05", "Onde o dinheiro entra", "O funil não termina no fechamento.");

const DEGRAUS = [
  {
    titulo: "Presença",
    faixa: "R$ 1,5 mil a R$ 3 mil",
    apoio: "Costuma ser a primeira venda. A\nfunção dela é provar entrega com\nrisco baixo para o cliente.",
  },
  {
    titulo: "Sistema",
    faixa: "R$ 4 mil a R$ 10 mil ou mais",
    apoio: "A venda principal, e quase sempre\ndepois da primeira. Raramente sai\nna primeira conversa.",
  },
  {
    titulo: "Plano mensal",
    faixa: "R$ 200 a R$ 1 mil por mês",
    apoio: "Decide-se no encerramento do\nprojeto, quando a satisfação está\nno pico. É o que sustenta a saída.",
  },
];

const DEG_L = 440;
const DEG_A = 168;
const DEG_Y = DINHEIRO_Y + 72;

DEGRAUS.forEach((degrau, i) => {
  const x = X0 + i * (DEG_L + 30);
  caixa(x, DEG_Y, DEG_L, DEG_A, { borda: BORDA, fundo: "#ffffff" });
  texto(x + 22, DEG_Y + 22, degrau.titulo, { tamanho: 20 });
  texto(x + 22, DEG_Y + 54, degrau.faixa, { tamanho: 15, cor: TEAL });
  texto(x + 22, DEG_Y + 88, degrau.apoio, { tamanho: 13, cor: MUTED });
});

texto(X0, DEG_Y + DEG_A + 22, "Um funil que só mede projeto fechado mede metade do negócio. O indicador da sua transição é a MRR somada, não a quantidade de projetos.", {
  tamanho: 14,
  cor: TINTA,
});

/* ------------------------------------------------------------------ */
/* 6. O que ainda não está de pé                                       */
/* ------------------------------------------------------------------ */

const FALTA_Y = DEG_Y + DEG_A + 90;
tituloDeSecao(X0, FALTA_Y, "06", "O que ainda não está de pé", "Em ordem de retorno.");

const FALTAS = [
  { titulo: "Indicação provocada", apoio: "Canal mais forte do nicho,\nhoje entregue à sorte." },
  { titulo: "Prova social", apoio: "Nenhum depoimento no site, e\num case sem autorização escrita." },
  { titulo: "Follow-up de proposta", apoio: "Sem cadência, proposta enviada\nmorre em silêncio." },
  { titulo: "Medição", apoio: "Não se sabe em que passo do\nquiz as pessoas desistem." },
];

const FAL_L = 340;
const FAL_A = 128;
const FAL_Y = FALTA_Y + 72;

FALTAS.forEach((falta, i) => {
  const x = X0 + i * (FAL_L + 24);
  caixa(x, FAL_Y, FAL_L, FAL_A, { borda: BORDA, fundo: ALERTA_CLARO });
  texto(x + 20, FAL_Y + 22, `0${i + 1}`, { tamanho: 12, cor: ALERTA });
  texto(x + 20, FAL_Y + 46, falta.titulo, { tamanho: 17 });
  texto(x + 20, FAL_Y + 78, falta.apoio, { tamanho: 12, cor: MUTED });
});

/* Rodapé */
const RODAPE_Y = FAL_Y + FAL_A + 50;
linha(X0, RODAPE_Y, 1520, RODAPE_Y);
texto(X0, RODAPE_Y + 20, "Fontes: _memoria/jornada-de-compra.md, _memoria/comercial.md e _memoria/nutricao.md. Os percentuais da seção 04 são premissa a validar com dado real.", {
  tamanho: 13,
  cor: MUTED,
});

/* ------------------------------------------------------------------ */

const arquivo = {
  type: "excalidraw",
  version: 2,
  source: "https://excalidraw.com",
  elements: elementos,
  appState: { gridSize: null, viewBackgroundColor: "#ffffff" },
  files: {},
};

const destino = process.argv[2];
writeFileSync(destino, `${JSON.stringify(arquivo, null, 2)}\n`);
console.log(`${elementos.length} elementos em ${destino}`);
