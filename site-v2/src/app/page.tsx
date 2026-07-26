import { ContatoSection, SiteFooter } from "@/components/contato-section";
import { DuvidasSection } from "@/components/duvidas-section";
import { HeroSection } from "@/components/hero-section";
import { ProcessoSection } from "@/components/processo-section";
import { QuemFazSection } from "@/components/quem-faz-section";
import { SiteHeader } from "@/components/site-header";
import { SolucoesSection } from "@/components/solucoes-section";
import { WhatsappFlutuante } from "@/components/whatsapp-flutuante";
import { duvidas } from "@/lib/duvidas";
import { site } from "@/lib/site";

/*
  Dados estruturados. Portados do site atual (site/index.html), que já tinha
  Person, ProfessionalService, SoftwareApplication e FAQPage. A recomendação do
  Next 16 é renderizar como <script> em page.tsx, não via next/script.
*/
const dadosEstruturados = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Edson Cesar de Alencar",
      jobTitle: "Engenheiro de Software",
      worksFor: { "@type": "Organization", name: "ProgrameAi" },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Universidade Federal Rural do Semi-Árido (UFERSA)",
      },
      knowsAbout: [
        "Desenvolvimento de software",
        "Java",
        "Spring Boot",
        "React",
        "Next.js",
        "Clean Architecture",
        "Healthtech",
        "Fintech",
        "LGPD",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mossoró",
        addressRegion: "RN",
        addressCountry: "BR",
      },
      email: `mailto:${site.email}`,
      url: `${site.dominio}/`,
      sameAs: [site.github],
    },
    {
      "@type": "ProfessionalService",
      name: "ProgrameAi",
      description:
        "Desenvolvimento de software sob medida: sites, sistemas internos, CRM, automação de processos e SaaS. Engenharia com experiência em sistemas de alta criticidade.",
      founder: { "@type": "Person", name: "Edson Cesar de Alencar" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Serviços da ProgrameAi",
        itemListElement: [
          "Sites profissionais e presença no Google",
          "Sistemas e CRM sob medida",
          "Automação de processos e de atendimento no WhatsApp",
          "Desenvolvimento de SaaS e MVP",
        ].map((nome) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: nome },
        })),
      },
      url: `${site.dominio}/`,
      telephone: "+55-84-99939-8021",
      priceRange: "$$",
      areaServed: [
        { "@type": "City", name: "Mossoró" },
        { "@type": "Country", name: "Brasil" },
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mossoró",
        addressRegion: "RN",
        addressCountry: "BR",
      },
      sameAs: [site.github],
    },
    {
      "@type": "FAQPage",
      mainEntity: duvidas.map((item) => ({
        "@type": "Question",
        name: item.pergunta,
        acceptedAnswer: { "@type": "Answer", text: item.resposta },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(dadosEstruturados).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />
      <main>
        <HeroSection />
        <SolucoesSection />
        <ProcessoSection />
        <QuemFazSection />
        <DuvidasSection />
        <ContatoSection />
      </main>
      <SiteFooter />
      <WhatsappFlutuante />
    </>
  );
}
