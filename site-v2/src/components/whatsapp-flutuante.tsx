import { IconeWhatsapp } from "@/components/marca";
import { cta } from "@/lib/site";

/**
 * Botão fixo de WhatsApp. Em teal e não no verde do WhatsApp, porque o design
 * guide proíbe cor fora da paleta como elemento de marca. O glifo já entrega
 * o reconhecimento sem precisar do verde.
 */
export function WhatsappFlutuante() {
  return (
    <a
      href={cta.principal}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="group fixed right-5 bottom-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-teal text-white shadow-[0_12px_34px_-10px_rgba(14,124,123,0.7)] transition-transform duration-200 hover:scale-[1.06] active:scale-95"
    >
      <IconeWhatsapp className="h-7 w-7" />
    </a>
  );
}
