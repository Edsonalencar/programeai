import { ContatoSection, SiteFooter } from "@/components/contato-section";
import { DuvidasSection } from "@/components/duvidas-section";
import { HeroSection } from "@/components/hero-section";
import { ProcessoSection } from "@/components/processo-section";
import { ProdutosSection } from "@/components/produtos-section";
import { ProjetosSection } from "@/components/projetos-section";
import { QuemFazSection } from "@/components/quem-faz-section";
import { SiteHeader } from "@/components/site-header";
import { SolucoesSection } from "@/components/solucoes-section";
import { WhatsappFlutuante } from "@/components/whatsapp-flutuante";
import { duvidas } from "@/lib/duvidas";
import { projetos } from "@/lib/projetos";
import { rotas, site } from "@/lib/site";

/*
  Dados estruturados: Person, Organization e FAQPage. A recomendação do Next 16
  é renderizar como <script> em page.tsx, não via next/script.

  O site antigo (site/index.html) usava ProfessionalService com endereço em
  Mossoró. Isso saiu de propósito: a operação é 100% online, então não existe
  endereço nem área de atendimento física pra declarar.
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
      email: `mailto:${site.email}`,
      url: `${site.dominio}/`,
      sameAs: [site.github],
    },
    {
      /*
        Organization e não ProfessionalService: aquele é subtipo de LocalBusiness
        e espera endereço e área de atendimento física, coisas que uma operação
        100% online não tem. Declarar LocalBusiness sem endereço é schema
        inválido, então o tipo acompanha o posicionamento.
      */
      "@type": "Organization",
      name: "ProgrameAi",
      description:
        "Desenvolvimento de software sob medida: sites, sistemas internos, CRM, automação de processos e SaaS. Engenharia com experiência em sistemas de alta criticidade.",
      founder: { "@type": "Person", name: "Edson Cesar de Alencar" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Serviços da ProgrameAi",
        itemListElement: [
          ...[
            "Sites profissionais e presença no Google",
            "Sistemas e CRM sob medida",
            "Automação de processos e de atendimento no WhatsApp",
            "Desenvolvimento de SaaS e MVP",
          ].map((nome) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: nome },
          })),
          /*
            Os dois produtos empacotados entram no catálogo com a URL da própria
            página. É o que dá ao Google o vínculo entre a empresa e as duas
            ofertas que têm página própria, em vez de deixá-las como páginas
            órfãs achadas só pelo link interno.
          */
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Agenda Cheia, presença e sistema para clínicas de medicina estética",
              url: `${site.dominio}${rotas.agendaCheia}`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "SoftwareApplication",
              name: "ProgrameAi CRM",
              applicationCategory: "BusinessApplication",
              url: `${site.dominio}${rotas.crm}`,
            },
          },
        ],
      },
      url: `${site.dominio}/`,
      telephone: "+55-84-99939-8021",
      areaServed: { "@type": "Country", name: "Brasil" },
      sameAs: [site.github],
    },
    {
      /*
        Portfólio declarado como ItemList, e não como uma pilha de
        CreativeWork solta: assim o Google entende que são itens de uma mesma
        lista de trabalhos e não quatro entidades sem relação.

        Cada item aponta pra imagem do print e, quando existe, pro endereço
        público do projeto ou pra página do produto aqui dentro.
      */
      "@type": "ItemList",
      name: "Projetos entregues pela ProgrameAi",
      itemListElement: projetos.map((projeto, indice) => ({
        "@type": "ListItem",
        position: indice + 1,
        item: {
          "@type": "CreativeWork",
          name: projeto.nome,
          description: projeto.resumo,
          about: projeto.categoria,
          image: `${site.dominio}${projeto.imagem}`,
          creator: { "@type": "Organization", name: site.nome },
          ...(projeto.externo ? { url: projeto.externo } : {}),
          ...(projeto.interno
            ? { sameAs: `${site.dominio}${projeto.interno}` }
            : {}),
        },
      })),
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
        {/*
          Produtos e Projetos entram entre Soluções e Processo de propósito:
          depois de dizer o que faz e antes de explicar como trabalha, é a hora
          de provar que já fez e de oferecer o caminho curto pra quem se
          reconhece num dos dois públicos.

          O ritmo de fundo continua alternando (branco, névoa, branco, névoa) e o
          escuro segue aparecendo uma vez só, na seção de autoridade.
        */}
        <ProdutosSection />
        <ProjetosSection />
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
