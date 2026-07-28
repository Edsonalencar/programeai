import { imagemSocial, TAMANHO_OG, TIPO_OG } from "@/lib/og";

export const alt =
  "ProgrameAi CRM: do primeiro contato ao último boleto, num só sistema";
export const size = TAMANHO_OG;
export const contentType = TIPO_OG;

export default function Image() {
  return imagemSocial({
    etiqueta: "ProgrameAi CRM",
    titulo: "Do primeiro contato ao último boleto",
    apoio: "Cliente, funil, proposta, projeto e financeiro num sistema só, com instância dedicada.",
  });
}
