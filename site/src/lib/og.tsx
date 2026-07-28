import { ImageResponse } from "next/og";

/*
  A imagem que aparece quando um link do site é colado no WhatsApp, no LinkedIn
  ou num grupo. Até aqui não existia nenhuma, e o `metadata` das três rotas
  apontava para o vazio: o link chegava como um retângulo cinza.

  Isso é indicação perdida. No nicho, a recomendação circula em conversa de
  WhatsApp, e o cartão do link é a primeira impressão de quem recebe.

  Gerada por código, e não desenhada, por três motivos: acompanha a copy quando
  ela muda, não depende de ferramenta de design para atualizar, e não adiciona
  binário ao repositório.

  Sem fonte customizada de propósito. Carregar a Geist aqui exigiria versionar o
  arquivo .ttf e lê-lo do disco a cada geração; a sans padrão do renderizador
  resolve num tamanho desses, e a marca se sustenta pela composição e pela cor.
*/

export const TAMANHO_OG = { width: 1200, height: 630 };
export const TIPO_OG = "image/png";

const TEAL = "#0E7C7B";
const TINTA = "#0B1220";
const MUTED = "#6B7280";

export type MarcaOg = "programeai" | "agenda-cheia";

/** Cada marca tem o seu mundo visual. Ver identidade/agenda-cheia/design-guide.md. */
const MARCAS = {
  programeai: {
    fundo: "#ffffff",
    tinta: TINTA,
    apoio: MUTED,
    acento: TEAL,
    assinatura: "PROGRAMEAI",
    rodape: "programeai.com.br",
  },
  "agenda-cheia": {
    fundo: "#14110f",
    tinta: "#ece5d9",
    apoio: "#c9b89a",
    acento: "#c9a96a",
    assinatura: "AGENDA CHEIA",
    rodape: "programeai.com.br/agenda-cheia",
  },
} as const satisfies Record<MarcaOg, unknown>;

export function imagemSocial(dados: {
  titulo: string;
  apoio: string;
  etiqueta: string;
  marca?: MarcaOg;
}) {
  const tema = MARCAS[dados.marca ?? "programeai"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: tema.fundo,
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Faixa de acento no topo: é o que dá identidade ao cartão em miniatura,
            quando o texto ainda não é legível na timeline. */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: 12,
            background: tema.acento,
          }}
        />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              letterSpacing: 6,
              color: tema.acento,
              fontWeight: 700,
            }}
          >
            {tema.assinatura}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 12,
              fontSize: 22,
              color: tema.apoio,
            }}
          >
            {dados.etiqueta}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 62,
              lineHeight: 1.12,
              fontWeight: 700,
              color: tema.tinta,
              letterSpacing: -1.5,
            }}
          >
            {dados.titulo}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 28,
              lineHeight: 1.4,
              color: tema.apoio,
            }}
          >
            {dados.apoio}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 22,
            color: tema.apoio,
          }}
        >
          <div
            style={{ display: "flex", width: 40, height: 3, background: tema.acento }}
          />
          {tema.rodape}
        </div>
      </div>
    ),
    TAMANHO_OG,
  );
}
