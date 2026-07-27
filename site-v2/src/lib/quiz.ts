/*
  O quiz de qualificação da ProgrameAi.

  Não é um formulário quebrado em telas. É a Conversa de Qualificação do Blair
  Enns automatizada, do jeito que ../../_memoria/principios-comerciais.md manda
  conduzir conversa comercial: diagnosticar antes de prescrever, perguntar o que
  a dor custa antes de falar de solução, falar de dinheiro cedo e sem
  constrangimento, e moderar o entusiasmo em vez de correr atrás.

  Por que quiz e não formulário: formulário pede dado e não devolve nada, então
  quem preenche paga um custo sem receber nada em troca. O quiz devolve uma
  leitura do cenário. Isso muda quem chega do outro lado: não é mais "um contato",
  é alguém que já se reconheceu num diagnóstico.

  A ORDEM É A ESTRATÉGIA. Cada passo existe num lugar específico:

    1. Momento     começa por identidade e ambição, o que a pessoa quer ser. É a
                   pergunta mais fácil de responder e a mais interessante pra
                   ela. Também define a trilha do diagnóstico.
    2. Dor         múltipla escolha, de propósito: marcar três coisas custa menos
                   esforço que escrever uma frase, e entrega mais informação.
    3. Custo       o coração. É a Conversa de Valor: a pessoa mede sozinha o que
                   a inércia custa. Quem responde aqui sai mais convencido do que
                   qualquer copy convence, e a resposta é a âncora de preço.
    4. Operação    porte. Barato de responder, e é o que separa quem precisa de
                   um site de quem precisa de sistema.
    5. Prazo       urgência. Também é onde existe a saída honesta ("só
                   pesquisando"), que qualifica em vez de desqualificar.
    6. Investimento
                   dinheiro depois do valor, nunca antes. Nesse ponto a pessoa já
                   disse o que a dor custa, então a faixa deixa de ser um preço
                   solto e passa a ser comparação. Sempre com a saída "não sei".
    7. Contato     por último. Pedir telefone na primeira tela é pedir antes de
                   ter dado qualquer coisa.

  Trocar a ordem quebra a lógica. Se dinheiro vem antes de custo, viram duas
  perguntas de preço sem âncora. Se contato vem antes do diagnóstico, volta a ser
  o formulário que já existia.

  As faixas de investimento seguem a escada de valor de ../../_memoria/comercial.md.
  Nenhuma delas aparece na página como preço de oferta: aqui são faixa de
  orçamento do cliente, não tabela nossa.
*/

export type OpcaoQuiz = {
  valor: string;
  rotulo: string;
  /** Segunda linha, em texto menor. Serve pra desambiguar sem inflar o rótulo. */
  apoio?: string;
};

export type PerguntaQuiz = {
  id: string;
  /** Eyebrow do passo. Curto, porque aparece ao lado do contador. */
  rotulo: string;
  titulo: string;
  apoio?: string;
  /** Múltipla escolha precisa de botão pra seguir; escolha única avança no clique. */
  multipla?: boolean;
  opcoes: readonly OpcaoQuiz[];
};

export const perguntas: readonly PerguntaQuiz[] = [
  {
    id: "momento",
    rotulo: "Seu momento",
    titulo: "Onde a sua empresa está agora?",
    apoio: "Escolha o que estiver mais perto. Nada aqui é definitivo.",
    opcoes: [
      {
        valor: "ideia",
        rotulo: "Tenho uma ideia e quero tirar do papel",
        apoio: "Produto novo, aplicativo, algo que ainda não existe",
      },
      {
        valor: "operacao",
        rotulo: "O negócio roda, mas a operação é no improviso",
        apoio: "Planilha, WhatsApp e informação na cabeça das pessoas",
      },
      {
        valor: "presenca",
        rotulo: "Quem me procura não me encontra",
        apoio: "Sem site, sem Google, sem lugar pra mandar o cliente",
      },
      {
        valor: "teto",
        rotulo: "Tenho sistema, mas ele já não dá conta",
        apoio: "Trava, cai, ou ninguém mais consegue mexer nele",
      },
    ],
  },
  {
    id: "dor",
    rotulo: "A dor",
    titulo: "O que mais te incomoda hoje?",
    apoio: "Marque quantas quiser. Quanto mais honesto, melhor a leitura.",
    multipla: true,
    opcoes: [
      { valor: "cliente", rotulo: "Não chega cliente novo com constância" },
      { valor: "retrabalho", rotulo: "Minha equipe repete trabalho que máquina fazia" },
      { valor: "vazamento", rotulo: "Perco informação entre uma etapa e outra" },
      { valor: "medir", rotulo: "Não consigo medir o que está funcionando" },
      { valor: "queda", rotulo: "O que eu uso hoje falha na hora errada" },
      { valor: "gargalo", rotulo: "Eu sou o gargalo, tudo passa por mim" },
    ],
  },
  {
    id: "custo",
    rotulo: "O custo",
    titulo: "Se nada mudar nos próximos seis meses, o que isso te custa?",
    apoio:
      "É a pergunta que mais muda a conversa. Responder por aproximação já serve.",
    opcoes: [
      {
        valor: "venda",
        rotulo: "Venda que já estava na mão e escapou",
        apoio: "O cliente chegou e eu não consegui atender a tempo",
      },
      {
        valor: "folha",
        rotulo: "Hora paga pra fazer trabalho repetitivo",
        apoio: "Gente boa ocupada com o que um sistema resolvia",
      },
      {
        valor: "teto",
        rotulo: "Um teto de clientes que eu não consigo passar",
        apoio: "Pra crescer eu teria que contratar, não melhorar o processo",
      },
      {
        valor: "reputacao",
        rotulo: "Cliente perdendo confiança na minha operação",
        apoio: "Erro, atraso ou informação perdida chegando até ele",
      },
      {
        valor: "naosei",
        rotulo: "Ainda não sei medir",
        apoio: "E descobrir isso é parte do que eu quero resolver",
      },
    ],
  },
  {
    id: "operacao",
    rotulo: "A operação",
    titulo: "Quantas pessoas trabalham com você?",
    apoio: "Muda o desenho da solução mais do que parece.",
    opcoes: [
      { valor: "so-eu", rotulo: "Só eu" },
      { valor: "2a5", rotulo: "De 2 a 5 pessoas" },
      { valor: "6a20", rotulo: "De 6 a 20 pessoas" },
      { valor: "mais20", rotulo: "Mais de 20 pessoas" },
    ],
  },
  {
    id: "prazo",
    rotulo: "O prazo",
    titulo: "Quando você quer isso rodando?",
    opcoes: [
      { valor: "atrasado", rotulo: "Ontem, já está atrasado" },
      { valor: "trimestre", rotulo: "Nos próximos três meses" },
      { valor: "ano", rotulo: "Esse ano, estou me organizando" },
      {
        valor: "pesquisa",
        rotulo: "Só pesquisando por enquanto",
        apoio: "Quero entender o caminho antes de decidir",
      },
    ],
  },
  {
    id: "investimento",
    rotulo: "O investimento",
    titulo: "Quanto você separou pra resolver isso?",
    apoio:
      "Pergunta desconfortável e necessária: é o que evita eu te propor algo fora da sua realidade.",
    opcoes: [
      {
        valor: "ate3",
        rotulo: "Até R$ 3 mil",
        apoio: "Dá pra resolver presença e ser encontrado",
      },
      {
        valor: "4a10",
        rotulo: "Entre R$ 4 mil e R$ 10 mil",
        apoio: "Dá pra um módulo ou automação sob medida",
      },
      {
        valor: "acima10",
        rotulo: "Acima de R$ 10 mil",
        apoio: "Dá pra resolver a operação inteira",
      },
      {
        valor: "naosei",
        rotulo: "Não sei ainda",
        apoio: "Quero entender o que isso custa antes de separar valor",
      },
    ],
  },
] as const;

export type RespostasQuiz = Record<string, string[]>;

/**
 * Limpa as respostas que chegaram do navegador, aceitando só id de pergunta e
 * valor de opção que existem aqui.
 *
 * A Server Action recebe um POST público, então o JSON do quiz é entrada
 * não confiável como qualquer outra. Sem essa peneira, dava pra gravar texto
 * arbitrário no campo de qualificação do CRM.
 */
export function sanitizarRespostas(bruto: unknown): RespostasQuiz {
  if (typeof bruto !== "string" || !bruto) return {};

  let cru: unknown;
  try {
    cru = JSON.parse(bruto);
  } catch {
    return {};
  }
  if (!cru || typeof cru !== "object") return {};

  const limpas: RespostasQuiz = {};

  for (const pergunta of perguntas) {
    const valores = (cru as Record<string, unknown>)[pergunta.id];
    if (!Array.isArray(valores)) continue;

    const permitidos = pergunta.opcoes.map((opcao) => opcao.valor);
    const aceitas = valores
      .filter((v): v is string => typeof v === "string")
      .filter((v) => permitidos.includes(v));

    // Escolha única não pode virar duas respostas por um POST forjado.
    const finais = pergunta.multipla ? aceitas.slice(0, permitidos.length) : aceitas.slice(0, 1);
    if (finais.length > 0) limpas[pergunta.id] = finais;
  }

  return limpas;
}

/** Primeira resposta de uma pergunta de escolha única. */
function uma(respostas: RespostasQuiz, id: string) {
  return respostas[id]?.[0] ?? "";
}

/**
 * Transcreve as respostas em texto corrido, com as perguntas por extenso.
 *
 * Existe pro lead chegar legível no destino. Um objeto de códigos (`"custo":
 * ["folha"]`) obriga quem lê a consultar este arquivo pra entender o lead, e na
 * hora de ligar pro cliente ninguém vai fazer isso.
 */
export function resumirRespostas(respostas: RespostasQuiz) {
  const linhas: string[] = [];

  for (const pergunta of perguntas) {
    const valores = respostas[pergunta.id];
    if (!valores?.length) continue;

    const rotulos = valores
      .map((valor) => pergunta.opcoes.find((o) => o.valor === valor)?.rotulo)
      .filter((r): r is string => Boolean(r));

    if (rotulos.length) linhas.push(`${pergunta.titulo} ${rotulos.join(" | ")}`);
  }

  return linhas.join("\n");
}

export type Diagnostico = {
  titulo: string;
  /** Dois parágrafos: o que foi lido e o que isso costuma significar. */
  leitura: readonly string[];
  caminho: { nome: string; texto: string };
  /**
   * Como a conversa segue. `conversa` é o convite pra call, `estudo` é o convite
   * mais leve pra quem disse que só está pesquisando.
   *
   * Existe por causa da regra de moderar o entusiasmo: empurrar call em quem
   * está pesquisando entrega o poder pro outro lado e queima a autoridade que o
   * diagnóstico acabou de construir.
   */
  tom: "conversa" | "estudo";
  proximoPasso: string;
};

const POR_MOMENTO: Record<string, Omit<Diagnostico, "tom" | "proximoPasso">> = {
  ideia: {
    titulo: "Uma ideia esperando virar produto",
    leitura: [
      "Você não precisa de um sistema grande, precisa da menor versão que já dê pra colocar na frente de gente de verdade e cobrar.",
      "O risco aqui quase nunca é técnico. É construir seis meses de recurso antes de descobrir qual parte o cliente realmente pagaria.",
    ],
    caminho: {
      nome: "Começar pela menor versão que já vende",
      texto:
        "A gente corta o escopo até sobrar o núcleo que resolve a dor, coloca isso no ar e deixa o uso decidir o que vem depois.",
    },
  },
  operacao: {
    titulo: "Uma operação que funciona apesar do processo",
    leitura: [
      "O negócio está de pé porque tem gente boa segurando as pontas. Isso funciona até o volume subir, e aí o improviso vira o teto.",
      "Quando a informação mora em planilha e conversa, ela não desaparece de uma vez. Ela vaza aos poucos, e o custo aparece como retrabalho e cliente irritado.",
    ],
    caminho: {
      nome: "Sistema sob medida, montado por partes",
      texto:
        "Primeiro o pedaço que dói mais e já devolve tempo. Depois o resto, com a operação rodando o tempo todo, sem parar pra migrar.",
    },
  },
  presenca: {
    titulo: "Um bom negócio que está invisível",
    leitura: [
      "Você já tem o que vender e já entrega bem. O que falta é existir no lugar onde a pessoa procura antes de decidir.",
      "É o problema mais rápido de resolver dessa lista, e o único que costuma se pagar no mesmo mês.",
    ],
    caminho: {
      nome: "Presença que traz cliente, não portfólio bonito",
      texto:
        "Site que carrega rápido e responde a dúvida de quem chega, perfil no Google configurado pra aparecer na busca da sua região, e um caminho claro até a conversa.",
    },
  },
  teto: {
    titulo: "Um sistema que virou teto",
    leitura: [
      "O sistema já foi a solução e agora é a restrição. Todo pedido novo vira negociação com o que já existe.",
      "Refazer tudo de uma vez é a tentação e o erro mais caro. Sistema legado se troca por partes, com o negócio rodando.",
    ],
    caminho: {
      nome: "Trocar por partes, sem parar a operação",
      texto:
        "A gente isola o pedaço mais crítico, reescreve com o antigo ainda no ar e vira a chave quando o novo já provou que aguenta.",
    },
  },
};

const GENERICO: Omit<Diagnostico, "tom" | "proximoPasso"> = {
  titulo: "Dá pra encaminhar a partir daqui",
  leitura: [
    "As suas respostas dão pra entender o rumo, e o resto se resolve melhor conversando do que preenchendo.",
    "Quinze minutos costumam bastar pra saber se faz sentido, e pra você sair com uma direção mesmo que não faça.",
  ],
  caminho: {
    nome: "Diagnóstico antes de qualquer proposta",
    texto:
      "Eu entendo a dor, digo por onde eu começaria e você decide depois disso, sem compromisso.",
  },
};

/**
 * Monta a leitura a partir das respostas.
 *
 * A trilha vem do momento, porque é ele que define a natureza do problema. O
 * custo e o prazo não trocam a trilha, ajustam o tom: é o que separa "vamos
 * marcar" de "te mando material e você me chama quando for a hora".
 */
export function diagnosticar(respostas: RespostasQuiz): Diagnostico {
  const momento = uma(respostas, "momento");
  const prazo = uma(respostas, "prazo");
  const custo = uma(respostas, "custo");
  const base = POR_MOMENTO[momento] ?? GENERICO;

  const pesquisando = prazo === "pesquisa";
  const leitura = [...base.leitura];

  /*
    Quem não sabe medir o custo ganha uma linha a mais, porque medir é justamente
    o primeiro entregável da conversa. Quem já sabe não precisa ouvir isso.
  */
  if (custo === "naosei") {
    leitura.push(
      "Você marcou que ainda não sabe medir o custo disso. Colocar número nessa conta é a primeira coisa que a gente faz junto, e é o que decide se vale investir agora ou não.",
    );
  }

  return {
    ...base,
    leitura,
    tom: pesquisando ? "estudo" : "conversa",
    proximoPasso: pesquisando
      ? "Você disse que está pesquisando, então não vou te empurrar reunião. Eu te chamo no WhatsApp com a leitura por escrito e o caminho que eu seguiria. Quando for a hora, você me chama."
      : "Eu te chamo no WhatsApp pra uma conversa de quinze minutos. Sem apresentação, sem proposta na mesa: eu pergunto, você responde e sai de lá sabendo por onde começar.",
  };
}
