import type { Metadata } from "next";
import { HeaderAc } from "@/components/agenda-cheia/header-ac";
import { HeroAc } from "@/components/agenda-cheia/hero-ac";
import {
  ContatoAc,
  FooterAc,
  PassosAc,
  QuemFazAc,
} from "@/components/agenda-cheia/fechamento-ac";
import {
  CuidadosAc,
  DegrausAc,
  DoresAc,
  LembreteAc,
} from "@/components/agenda-cheia/secoes-ac";
import { WhatsappFlutuante } from "@/components/whatsapp-flutuante";
import { cta, rotas, site } from "@/lib/site";

/*
  Agenda Cheia: a oferta da ProgrameAi para clínica de medicina estética,
  empacotada como sub-marca com identidade própria.

  Por que não parece o resto do site: o design-guide em
  identidade/agenda-cheia/design-guide.md define um mundo visual à parte, escuro
  com dourado champagne e serifado editorial, porque quem lê esta página é uma
  médica que investe em imagem, não um comprador de tecnologia. A marca-mãe
  aparece como endosso discreto, no header e no rodapé.

  Nenhum preço na página, de propósito. O fluxo comercial pede diagnóstico antes
  de orçamento, e as âncoras de valor ainda estão em validação.

  Pendência conhecida: o nome "Agenda Cheia" ainda não passou por checagem de
  domínio, arroba e INPI. Ver identidade/agenda-cheia/design-guide.md.
*/

const descricao =
  "Presença e sistema para clínicas de medicina estética: a paciente encontra a clínica, agenda sozinha e recebe o lembrete que evita a falta, com o cuidado que dado de saúde exige.";

const tituloSocial = "Agenda Cheia | Agenda cheia e cadeira que não fica vazia";

export const metadata: Metadata = {
  title: "Agenda Cheia | Presença e sistema para clínicas de medicina estética",
  description: descricao,
  alternates: { canonical: rotas.agendaCheia },
  openGraph: {
    type: "website",
    siteName: "Agenda Cheia por ProgrameAi",
    locale: "pt_BR",
    url: rotas.agendaCheia,
    title: tituloSocial,
    description: descricao,
  },
  twitter: {
    card: "summary_large_image",
    title: tituloSocial,
    description: descricao,
  },
};

/*
  Service, e não Product ou LocalBusiness: é um serviço prestado pela ProgrameAi
  para um público definido, entregue de forma remota. `audience` declara o
  público, que é o sinal mais útil aqui.

  Sem `offers` com preço: a página não mostra valor, então declarar um no schema
  seria dado inventado.
*/
const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Agenda Cheia",
  alternateName: "Agenda Cheia por ProgrameAi",
  serviceType:
    "Presença digital e sistema de gestão para clínicas de medicina estética",
  description: descricao,
  url: `${site.dominio}${rotas.agendaCheia}`,
  inLanguage: "pt-BR",
  provider: { "@type": "Organization", name: site.nome, url: `${site.dominio}/` },
  areaServed: { "@type": "Country", name: "Brasil" },
  audience: {
    "@type": "Audience",
    audienceType:
      "Clínicas de medicina estética e harmonização, dermatologia estética",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Degraus do Agenda Cheia",
    itemListElement: [
      {
        nome: "Presença",
        descricao:
          "Site da clínica, perfil no Google e link da bio, com texto escrito considerando as regras de publicidade médica.",
      },
      {
        nome: "Sistema",
        descricao:
          "Agendamento online, lembrete automático por WhatsApp, ficha de anamnese e evolução, termo de consentimento e galeria de antes e depois com acesso restrito.",
      },
      {
        nome: "Acompanhamento",
        descricao:
          "Hospedagem, backup, monitoramento, manutenção, evoluções mensais e suporte direto.",
      },
    ].map((degrau) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: degrau.nome,
        description: degrau.descricao,
      },
    })),
  },
};

export default function AgendaCheiaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(dadosEstruturados).replace(/</g, "\\u003c"),
        }}
      />
      <HeaderAc />
      <main>
        <HeroAc />
        <DoresAc />
        <DegrausAc />
        <LembreteAc />
        <CuidadosAc />
        <QuemFazAc />
        <PassosAc />
        <ContatoAc />
      </main>
      <FooterAc />
      <WhatsappFlutuante href={cta.agendaCheia} tema="champagne" />
    </>
  );
}
