import { imagemSocial, TAMANHO_OG, TIPO_OG } from "@/lib/og";

export const alt =
  "ProgrameAi: sites, sistemas e automações sob medida para o seu negócio";
export const size = TAMANHO_OG;
export const contentType = TIPO_OG;

/*
  Lidera pelo resultado, como toda copy da marca: quem vê o cartão no WhatsApp
  precisa entender o que ganha, não que tecnologia é usada.
*/
export default function Image() {
  return imagemSocial({
    etiqueta: "Desenvolvimento de software sob medida",
    titulo: "Software que traz cliente e organiza a operação",
    apoio: "Sites, sistemas, CRM e automações, feitos por quem entrega e não some depois.",
  });
}
