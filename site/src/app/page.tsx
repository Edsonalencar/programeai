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
import { apps, perfis, rotas, site } from "@/lib/site";

/*
  Dados estruturados: WebSite, Person, Organization, ItemList e FAQPage. A
  recomendação do Next 16 é renderizar como <script> em page.tsx, não via
  next/script.

  A primeira versão deste site (estática, já removida) usava ProfessionalService
  com endereço em Mossoró. Isso saiu de propósito: a operação é 100% online, e
  ProfessionalService é subtipo de LocalBusiness, que espera endereço físico.

  Decidido em 28/07/2026: entra `address` com cidade e estado, sem logradouro e
  sem trocar o tipo, para o nome, o telefone e a localidade baterem com a ficha
  do Google Meu Negócio. Ainda não implementado. Ver ARQUITETURA.md §8.

  Os nós têm `@id` e se referenciam entre si de propósito. Sem isso, um
  rastreador lê três entidades soltas que por acaso citam nomes parecidos; com
  isso, lê UMA entidade (a empresa), quem a fundou e o site que fala por ela. É
  essa ligação que faz um modelo de linguagem responder "a ProgrameAi é X,
  fundada por Y" em vez de não responder nada. A ProgrameAi já recebeu cliente
  por recomendação de IA: ser legível como entidade é canal, não enfeite.
*/
const ID_ORGANIZACAO = `${site.dominio}/#organizacao`;
const ID_PESSOA = `${site.dominio}/#edson-alencar`;
const ID_SITE = `${site.dominio}/#site`;

const dadosEstruturados = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": ID_SITE,
      url: `${site.dominio}/`,
      name: site.nome,
      description:
        "Site da ProgrameAi: desenvolvimento de sites, sistemas, CRM e automações sob medida.",
      inLanguage: "pt-BR",
      publisher: { "@id": ID_ORGANIZACAO },
    },
    {
      "@type": "Person",
      "@id": ID_PESSOA,
      name: "Edson Cesar de Alencar",
      jobTitle: "Engenheiro de Software",
      description:
        "Engenheiro de software com mais de cinco anos construindo sistemas de alta criticidade em fintech e healthtech, fundador da ProgrameAi e cofundador técnico do Mind Safe.",
      image: `${site.dominio}/edson-alencar.jpg`,
      worksFor: { "@id": ID_ORGANIZACAO },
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
      /*
        Na pessoa entra só o GitHub: é o perfil que é DELE. O Instagram é da
        empresa e fica na Organization, senão as duas entidades passam a
        reivindicar o mesmo perfil e o sinal se embaralha.
      */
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
      "@id": ID_ORGANIZACAO,
      name: "ProgrameAi",
      /*
        `alternateName` existe porque a marca é lida e escrita de várias formas
        ("Programe AI", "Programe AI"), e quem pergunta a uma IA raramente
        acerta a grafia. Sem isso, a mesma empresa vira três entidades fracas.
      */
      alternateName: ["Programe AI", "PrograameAi", "Programeai"],
      slogan: site.slogan,
      description:
        "Desenvolvimento de software sob medida: sites, sistemas internos, CRM, automação de processos e SaaS. Engenharia com experiência em sistemas de alta criticidade.",
      foundingDate: "2023",
      logo: {
        "@type": "ImageObject",
        url: `${site.dominio}/icon.svg`,
        caption: "ProgrameAi",
      },
      image: `${site.dominio}/opengraph-image`,
      email: `mailto:${site.email}`,
      /*
        `knowsAbout` na empresa, e não só na pessoa: é o campo que responde "essa
        empresa faz o quê?" para quem lê a entidade sem ler a página.
      */
      knowsAbout: [
        "Desenvolvimento de sites",
        "Sistemas de gestão sob medida",
        "CRM",
        "Automação de processos",
        "Automação de atendimento no WhatsApp",
        "Desenvolvimento de MVP e SaaS",
        "Integração de sistemas",
        "LGPD",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Vendas e atendimento",
        telephone: "+55-84-99939-8021",
        email: site.email,
        availableLanguage: "Portuguese",
        areaServed: "BR",
      },
      founder: { "@id": ID_PESSOA },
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
      /*
        `sameAs` é o que confirma a entidade fora daqui: um perfil só é prova
        quando o site aponta pra ele e ele aponta de volta. A lista vive em
        `lib/site.ts`, porque é dado da marca e não deste schema. Falta a ficha
        do Google Meu Negócio, que é a confirmação de maior peso para busca.
      */
      sameAs: [...perfis],
      /*
        Os dois sistemas em produção declarados como obra da empresa. É prova
        verificável (endereço público que responde) e é o tipo de fato que uma
        IA consegue conferir sozinha antes de recomendar alguém.
      */
      owns: [
        {
          "@type": "SoftwareApplication",
          name: "ProgrameAi CRM",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          url: apps.crm,
        },
      ],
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
      itemListOrder: "https://schema.org/ItemListUnordered",
      itemListElement: projetos.map((projeto, indice) => ({
        "@type": "ListItem",
        position: indice + 1,
        item: {
          "@type": "CreativeWork",
          name: projeto.nome,
          description: projeto.resumo,
          about: projeto.categoria,
          image: `${site.dominio}${projeto.imagem}`,
          creator: { "@id": ID_ORGANIZACAO },
          ...(projeto.externo ? { url: projeto.externo } : {}),
          ...(projeto.interno
            ? { sameAs: `${site.dominio}${projeto.interno}` }
            : {}),
        },
      })),
    },
    {
      /*
        O FAQ é a parte mais citável do site: pergunta e resposta autocontidas
        são exatamente o formato que um modelo de linguagem consegue reproduzir
        sem interpretar o resto da página. Por isso ele é declarado como parte
        do site, e não como uma ilha.
      */
      "@type": "FAQPage",
      "@id": `${site.dominio}/#duvidas`,
      isPartOf: { "@id": ID_SITE },
      about: { "@id": ID_ORGANIZACAO },
      inLanguage: "pt-BR",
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
