export const site = {
  nome: "ProgrameAi",
  dominio: "https://programeai.com.br",
  slogan: "Onde ideias viram produtos e produtos viram negócios",
  cidade: "Mossoró/RN",
  email: "edson.cesar.alencar@gmail.com",
  telefone: "+55 (84) 99939-8021",
  github: "https://github.com/Edsonalencar",
} as const;

/** Monta o link do WhatsApp já com a mensagem de entrada, pra saber de onde veio o lead. */
export function whatsapp(mensagem: string) {
  return `https://wa.me/5584999398021?text=${encodeURIComponent(mensagem)}`;
}

export const cta = {
  principal: whatsapp("Olá, vim pelo site da ProgrameAi e quero conversar."),
  diagnostico: whatsapp(
    "Olá, vim pelo site da ProgrameAi e quero o diagnóstico gratuito.",
  ),
  site: whatsapp(
    "Olá, vim pelo site da ProgrameAi. Quero falar sobre site e presença no Google.",
  ),
  sistema: whatsapp(
    "Olá, vim pelo site da ProgrameAi. Quero falar sobre um sistema sob medida.",
  ),
  automacao: whatsapp(
    "Olá, vim pelo site da ProgrameAi. Quero falar sobre automação e atendimento.",
  ),
} as const;

export const nav = [
  { href: "#solucoes", label: "Soluções" },
  { href: "#processo", label: "Como funciona" },
  { href: "#quem-faz", label: "Quem faz" },
  { href: "#duvidas", label: "Dúvidas" },
] as const;
