import nodemailer, { type Transporter } from "nodemailer";

/*
  Envio de e-mail do site, por SMTP.

  Serviço OPCIONAL, no mesmo desenho do destino do lead: sem `SMTP_HOST` no
  ambiente, nada é enviado e a função devolve `desabilitado` em vez de estourar.
  O motivo é o mesmo em todo o fluxo de captação: e-mail é o segundo passo, e
  falha dele nunca pode derrubar o primeiro, que é registrar o lead.

  Por SMTP e não por API de fornecedor porque as credenciais já existem: são as
  mesmas que o CRM usa (`crm.programeai.com.br`). Um fornecedor novo aqui seria
  mais uma conta, mais um segredo e mais uma fatura pra fazer o que a caixa atual
  já faz.

  Módulo de servidor: só é importado pela Server Action. Nenhuma variável tem
  prefixo `NEXT_PUBLIC_`, então nada disso chega ao navegador.
*/

export type ResultadoDeEnvio =
  | { status: "enviado" }
  | { status: "desabilitado" };

export type Mensagem = {
  para: string;
  assunto: string;
  /** Versão em texto puro. Obrigatória: cliente que bloqueia HTML lê esta. */
  texto: string;
  html: string;
  /** Onde a resposta deve cair. É o e-mail que a pessoa realmente lê. */
  responderPara?: string;
};

/*
  Criado uma vez e reaproveitado. O transporter mantém o pool de conexões, e
  criar um por envio faz um handshake TLS novo a cada lead.
*/
let transporte: Transporter | null = null;

function habilitado() {
  return Boolean(process.env.SMTP_HOST);
}

function remetente() {
  return process.env.MAIL_FROM || process.env.SMTP_USER || "";
}

function obterTransporte(): Transporter {
  transporte ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD }
      : undefined,
  });
  return transporte;
}

/**
 * Envia a mensagem. **Propaga** a exceção do SMTP: quem chama decide o que fazer
 * com a falha, e no fluxo do lead a decisão é registrar e seguir, porque o lead
 * já está entregue nesse ponto.
 */
export async function enviarEmail(
  mensagem: Mensagem,
): Promise<ResultadoDeEnvio> {
  if (!habilitado()) return { status: "desabilitado" };

  await obterTransporte().sendMail({
    from: remetente(),
    to: mensagem.para,
    replyTo: mensagem.responderPara,
    subject: mensagem.assunto,
    text: mensagem.texto,
    html: mensagem.html,
  });

  return { status: "enviado" };
}
