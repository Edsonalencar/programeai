import { IconeWhatsapp } from "@/components/marca";
import { cta } from "@/lib/site";

/**
 * Botão fixo de WhatsApp. Em teal e não no verde do WhatsApp, porque o design
 * guide proíbe cor fora da paleta como elemento de marca. O glifo já entrega
 * o reconhecimento sem precisar do verde.
 *
 * `href` existe pra cada página mandar a própria mensagem de entrada: assim dá
 * pra saber se o lead veio da home, da página do CRM ou do Agenda Cheia sem
 * perguntar. `tema` troca o acento pro champagne da sub-marca.
 */
const temas = {
  teal: "bg-teal text-white shadow-[0_12px_34px_-10px_rgba(14,124,123,0.7)]",
  champagne:
    "bg-ac-champagne text-ac-espresso shadow-[0_12px_34px_-10px_rgba(201,169,106,0.65)]",
} as const;

export function WhatsappFlutuante({
  href = cta.principal,
  tema = "teal",
}: {
  href?: string;
  tema?: keyof typeof temas;
} = {}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className={`group fixed right-5 bottom-5 z-40 flex h-14 w-14 items-center justify-center rounded-full transition-transform duration-200 hover:scale-[1.06] active:scale-95 ${temas[tema]}`}
    >
      <IconeWhatsapp className="h-7 w-7" />
    </a>
  );
}
