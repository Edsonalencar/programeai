import { imagemSocial, TAMANHO_OG, TIPO_OG } from "@/lib/og";

export const alt =
  "Agenda Cheia: presença e sistema para clínicas de medicina estética";
export const size = TAMANHO_OG;
export const contentType = TIPO_OG;

/*
  Cartão na identidade da sub-marca (escuro e champagne), não na da marca-mãe:
  o link do Agenda Cheia circula em grupo de médica, e chegar com a cara da
  ProgrameAi quebraria o mundo visual que a landing constrói.

  Publicidade médica tem regra (Resolução CFM 2.336/2023): nada de promessa de
  resultado de procedimento nem de garantia. A promessa é de operação.
*/
export default function Image() {
  return imagemSocial({
    marca: "agenda-cheia",
    etiqueta: "Para clínicas de medicina estética",
    titulo: "A clínica encontrada, e à altura do seu trabalho",
    apoio: "Presença digital e sistema de agenda, com o dado do paciente tratado como dado de saúde.",
  });
}
