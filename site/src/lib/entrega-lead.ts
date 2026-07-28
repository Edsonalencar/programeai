/*
  Para onde o lead vai depois de validado. Módulo de servidor: só é importado
  pela Server Action, então nada aqui (nem token, nem URL) chega ao navegador.

  A decisão de produto é que o lead nasce dentro do ProgrameAi CRM, que é o
  nosso próprio sistema. O endpoint existe desde a fase de ingestão externa
  (`POST /api/v1/leads/intake`, documentado em `apps/api/ENDPOINTS.md` do CRM):
  ele cria o cliente com status LEAD, o contato principal, deduplica por telefone
  e notifica o dono na hora. Este arquivo escolhe o destino em cascata:

    1. CRM, quando `CRM_LEADS_URL` e `CRM_LEADS_TOKEN` existirem no ambiente.
    2. Webhook genérico, quando `LEADS_WEBHOOK_URL` existir. É a ponte pra hoje:
       aponta pro que estiver à mão (n8n, Make, Zapier, relay de e-mail) sem
       este código precisar saber de nenhum fornecedor.
    3. Registro no log do servidor, sempre. É a última rede, não um destino de
       verdade: lead que só existe em log depende de alguém ir ler o log.

  A cascata também é o que segura a falha. Se o CRM cair, a tentativa desce pro
  webhook e o lead não some no meio do caminho.
*/

import type { Lead } from "@/lib/leads";
import { diagnosticar, resumirRespostas, type RespostasQuiz } from "@/lib/quiz";

/** Rótulo da origem como o CRM vai arquivar. Fixo aqui pra não virar string solta no relatório. */
const ORIGEM_CRM: Record<Lead["origem"], string> = {
  site: "site-institucional",
  "agenda-cheia": "landing-agenda-cheia",
};

/**
 * Corpo da requisição, e portanto o contrato do endpoint de ingestão do CRM
 * (`IntakeLeadDto`, do outro lado). Os nomes dos campos são os mesmos nos dois
 * repositórios, e o CRM recusa com 400 qualquer campo que não conheça: renomear
 * algo aqui derruba a captação em produção sem quebrar teste nenhum daqui.
 *
 * Campo sem valor vai como `null` e não como string vazia, pra diferenciar "não
 * perguntamos" de "perguntamos e veio em branco".
 */
export type PayloadLead = {
  nome: string;
  /** DDD e número, só dígitos, sem o 55. */
  whatsapp: string;
  /** O mesmo número em E.164, pronto pra discagem e pra API do WhatsApp. */
  telefone: string;
  email: string | null;
  /** Nome da clínica, quando o lead vem do Agenda Cheia. */
  empresa: string | null;
  cidade: string | null;
  mensagem: string | null;
  origem: string;
  pagina: string;
  recebidoEm: string;
  /**
   * Respostas do quiz, em código, pra quem quiser filtrar e cruzar depois
   * ("quantos leads marcaram investimento acima de dez mil?").
   */
  qualificacao: RespostasQuiz | null;
  /**
   * Só o cenário que a qualificação apontou, em uma linha.
   *
   * Duplica a primeira linha do `resumo` de propósito: o CRM usa este campo no
   * corpo da notificação, que chega no celular. Fazer o CRM recortar isso do
   * texto do resumo amarraria o formato do aviso ao formato do resumo, e mudar
   * uma frase aqui quebraria o outro lado em silêncio.
   */
  cenario: string | null;
  /**
   * As mesmas respostas por extenso, com pergunta e resposta em texto corrido, e
   * o cenário que o diagnóstico apontou.
   *
   * Os dois formatos existem porque servem a momentos diferentes: o objeto serve
   * pra relatório, o texto serve pro minuto antes de ligar pro cliente. Um
   * atendente com pressa não vai abrir arquivo de código pra decifrar
   * `{"custo":["folha"]}`.
   */
  resumo: string | null;
};

function montarPayload(lead: Lead): PayloadLead {
  const ouNulo = (valor: string) => (valor ? valor : null);
  const temQuiz = Object.keys(lead.qualificacao).length > 0;

  const cenario = temQuiz ? diagnosticar(lead.qualificacao).titulo : "";
  const resumo = temQuiz
    ? [
        `Cenário identificado: ${cenario}`,
        "",
        resumirRespostas(lead.qualificacao),
      ].join("\n")
    : "";

  return {
    nome: lead.nome,
    whatsapp: lead.whatsapp,
    telefone: `+55${lead.whatsapp}`,
    email: ouNulo(lead.email),
    empresa: ouNulo(lead.clinica),
    cidade: ouNulo(lead.cidade),
    mensagem: ouNulo(lead.mensagem),
    origem: ORIGEM_CRM[lead.origem],
    pagina: lead.pagina,
    recebidoEm: new Date().toISOString(),
    qualificacao: temQuiz ? lead.qualificacao : null,
    cenario: ouNulo(cenario),
    resumo: ouNulo(resumo),
  };
}

/**
 * POST com prazo. Sem o timeout, um destino que trava deixa a pessoa olhando um
 * botão girando até o runtime desistir sozinho, que é a pior forma de perder
 * um lead que já estava preenchido.
 */
async function postar(url: string, payload: PayloadLead, token?: string) {
  const resposta = await fetch(url, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(8000),
    cache: "no-store",
  });

  if (!resposta.ok) {
    throw new Error(`${resposta.status} ${resposta.statusText}`);
  }
}

export type ResultadoEntrega = {
  /** Onde o lead efetivamente parou. `registro` significa que só o log tem. */
  destino: "crm" | "webhook" | "registro";
};

export async function entregarLead(lead: Lead): Promise<ResultadoEntrega> {
  const payload = montarPayload(lead);
  const crmUrl = process.env.CRM_LEADS_URL;
  const crmToken = process.env.CRM_LEADS_TOKEN;
  const webhookUrl = process.env.LEADS_WEBHOOK_URL;

  if (crmUrl && crmToken) {
    try {
      await postar(crmUrl, payload, crmToken);
      return { destino: "crm" };
    } catch (erro) {
      console.error("[lead] CRM recusou a ingestão:", erro);
    }
  }

  if (webhookUrl) {
    try {
      await postar(webhookUrl, payload);
      return { destino: "webhook" };
    } catch (erro) {
      console.error("[lead] webhook falhou:", erro);
    }
  }

  /*
    Linha única e em JSON de propósito: assim dá pra achar por `[lead]` e colar
    direto no CRM sem transcrever nada na mão.
  */
  console.warn(`[lead] sem destino configurado: ${JSON.stringify(payload)}`);
  return { destino: "registro" };
}
