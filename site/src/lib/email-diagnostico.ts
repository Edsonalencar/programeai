import { site, whatsapp } from "@/lib/site";
import type { Diagnostico } from "@/lib/quiz";
import type { Mensagem } from "@/lib/email";

/*
  O e-mail que entrega o diagnóstico a quem respondeu o quiz.

  Por que ele existe: até aqui, quem terminava o quiz via a leitura na tela e
  fechava a aba. Nada ficava na mão da pessoa, e nada ficava do nosso lado além
  do registro no CRM. O e-mail resolve os dois de uma vez: ela leva a leitura por
  escrito (que é o que ela pode reler, encaminhar pro sócio e voltar em três
  meses) e o endereço passa a existir de verdade, validado pela entrega.

  Regras de marca que valem aqui, iguais às do site (ver ../../CLAUDE.md e
  ../../../_memoria/preferencias.md):

  - Lidera pelo resultado, não pela tecnologia.
  - Sem travessão em nenhum texto.
  - Sem promessa vazia e sem urgência inventada.
  - Quem respondeu "só pesquisando" NÃO recebe convite pra reunião: o campo `tom`
    do diagnóstico decide o fechamento, exatamente como na tela.

  HTML de e-mail é HTML de 2005 de propósito: tabela, largura fixa e estilo
  inline. Gmail e Outlook descartam `<style>` no `<head>` e não entendem grid nem
  variável CSS, então o layout que sobrevive é esse.
*/

const TEAL = "#0E7C7B";
const TINTA = "#0B1220";
const MUTED = "#6B7280";
const BORDA = "#E5E7EB";
const NEVOA = "#F5F6F8";

/** Escapa o que vai pro HTML. O nome vem de campo aberto na internet. */
function escapar(valor: string) {
  return valor
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Primeiro nome, pra abertura soar como conversa e não como mala direta. */
function primeiroNome(nome: string) {
  return nome.trim().split(/\s+/)[0] ?? nome;
}

/**
 * O fechamento muda com o tom do diagnóstico.
 *
 * Em `estudo` (quem disse que só está pesquisando) o e-mail não pede reunião,
 * não marca hora e não cria urgência: quem está estudando e é empurrado some.
 * A oferta é continuar mandando coisa útil, e a decisão fica com a pessoa.
 */
function fechamento(diagnostico: Diagnostico) {
  return diagnostico.tom === "estudo"
    ? {
        titulo: "Sem pressa, e sem reunião",
        texto:
          "Você disse que está pesquisando, então eu não vou te empurrar call nenhuma. De vez em quando eu mando por aqui o que aprendo resolvendo esse tipo de problema em negócio de verdade. Quando for a hora, você me chama.",
        botao: "Falar comigo quando quiser",
      }
    : {
        titulo: "O próximo passo",
        texto: diagnostico.proximoPasso,
        botao: "Continuar no WhatsApp",
      };
}

export function emailDeDiagnostico(dados: {
  nome: string;
  email: string;
  diagnostico: Diagnostico;
}): Mensagem {
  const { nome, email, diagnostico } = dados;
  const nomeCurto = primeiroNome(nome);
  const encerra = fechamento(diagnostico);
  const linkWhatsapp = whatsapp(
    `Olá, sou ${nome}. Respondi o quiz no site da ProgrameAi e recebi o diagnóstico por e-mail.`,
  );

  const texto = [
    `${nomeCurto}, aqui está a leitura do seu cenário.`,
    "",
    diagnostico.titulo.toUpperCase(),
    "",
    ...diagnostico.leitura,
    "",
    `POR ONDE EU COMEÇARIA: ${diagnostico.caminho.nome}`,
    diagnostico.caminho.texto,
    "",
    encerra.titulo.toUpperCase(),
    encerra.texto,
    "",
    `WhatsApp: ${linkWhatsapp}`,
    "",
    "Edson Alencar, ProgrameAi",
    site.dominio,
    "",
    `Este e-mail foi para ${email} porque você pediu o diagnóstico no nosso site. Se não quiser receber mais nada, responde com "sai" e eu te removo na hora.`,
  ].join("\n");

  const paragrafo = (conteudo: string) =>
    `<p style="margin:0 0 14px;font-size:16px;line-height:1.65;color:${TINTA};">${escapar(conteudo)}</p>`;

  const html = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;padding:24px 12px;">
  <tr><td align="center">
    <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="width:560px;max-width:100%;text-align:left;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;">
      <tr><td style="padding-bottom:20px;">
        <span style="font-size:14px;font-weight:700;letter-spacing:.04em;color:${TEAL};">PROGRAMEAI</span>
      </td></tr>
      <tr><td>
        ${paragrafo(`${nomeCurto}, aqui está a leitura do seu cenário, por escrito.`)}
        <h1 style="margin:22px 0 14px;font-size:24px;line-height:1.25;color:${TINTA};">${escapar(diagnostico.titulo)}</h1>
        ${diagnostico.leitura.map(paragrafo).join("")}
      </td></tr>
      <tr><td style="padding:8px 0 4px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${NEVOA};border:1px solid ${BORDA};border-radius:12px;">
          <tr><td style="padding:18px 20px;">
            <p style="margin:0 0 6px;font-size:13px;font-weight:700;letter-spacing:.04em;color:${TEAL};">POR ONDE EU COMEÇARIA</p>
            <p style="margin:0 0 8px;font-size:17px;font-weight:700;line-height:1.35;color:${TINTA};">${escapar(diagnostico.caminho.nome)}</p>
            <p style="margin:0;font-size:15px;line-height:1.6;color:${TINTA};">${escapar(diagnostico.caminho.texto)}</p>
          </td></tr>
        </table>
      </td></tr>
      <tr><td style="padding-top:24px;">
        <p style="margin:0 0 8px;font-size:13px;font-weight:700;letter-spacing:.04em;color:${TEAL};">${escapar(encerra.titulo.toUpperCase())}</p>
        ${paragrafo(encerra.texto)}
        <a href="${linkWhatsapp}" style="display:inline-block;margin-top:6px;padding:13px 22px;border-radius:10px;background:${TEAL};color:#ffffff;font-size:15px;font-weight:700;text-decoration:none;">${escapar(encerra.botao)}</a>
      </td></tr>
      <tr><td style="padding-top:28px;border-top:1px solid ${BORDA};margin-top:28px;">
        <p style="margin:18px 0 4px;font-size:15px;color:${TINTA};">Edson Alencar</p>
        <p style="margin:0 0 14px;font-size:14px;color:${MUTED};">ProgrameAi, <a href="${site.dominio}" style="color:${TEAL};text-decoration:none;">programeai.com.br</a></p>
        <p style="margin:0;font-size:12px;line-height:1.6;color:${MUTED};">Você recebeu este e-mail em ${escapar(email)} porque pediu o diagnóstico no nosso site. Se não quiser receber mais nada, responde esta mensagem com "sai" e eu te removo na hora.</p>
      </td></tr>
    </table>
  </td></tr>
</table>`;

  return {
    para: email,
    // Assunto sem "Re:", sem emoji e sem promessa: é o diagnóstico que a pessoa
    // acabou de pedir, e o nome dela na caixa de entrada basta pra ser aberto.
    assunto: `${nomeCurto}, sua leitura: ${diagnostico.titulo}`,
    texto,
    html,
    // Resposta cai no e-mail que é lido de verdade, não no remetente técnico.
    responderPara: site.email,
  };
}
