import type { Metadata } from "next";
import { SiteFooter } from "@/components/contato-section";
import { HeroCrm } from "@/components/crm/hero-crm";
import {
  IndicadoresCrm,
  PilaresCrm,
  ProblemaCrm,
} from "@/components/crm/produto-crm";
import {
  DiferenciaisCrm,
  PlanoCrm,
  SegurancaCrm,
} from "@/components/crm/prova-crm";
import { SiteHeader } from "@/components/site-header";
import { WhatsappFlutuante } from "@/components/whatsapp-flutuante";
import { apps, cta, rotas, site } from "@/lib/site";

/*
  Página do ProgrameAi CRM, produto próprio vendido por assinatura mensal.

  Usa o header e o rodapé da marca-mãe de propósito: o CRM é um produto da
  ProgrameAi e assinado por ela, então continua no branco com teal. Sub-marca com
  identidade própria existe só no Agenda Cheia, que fala com outro público.

  A copy inteira sai de identidade/projetos/crm/APRESENTACAO-PRODUTO.md e descreve
  apenas o que o sistema faz hoje. Nada de perfis de acesso ou multiempresa, que
  ainda não existem: promessa que não se sustenta na demonstração queima a
  confiança que o resto da página constrói.
*/

const descricao =
  "O CRM que acompanha a sua agência do primeiro contato ao último boleto: clientes, funil de vendas, propostas, projetos e financeiro num só sistema, por assinatura mensal.";

const tituloSocial = "ProgrameAi CRM | Do primeiro contato ao último boleto";

export const metadata: Metadata = {
  title: "ProgrameAi CRM | Clientes, funil, propostas, projetos e financeiro",
  description: descricao,
  alternates: { canonical: rotas.crm },
  openGraph: {
    type: "website",
    siteName: site.nome,
    locale: "pt_BR",
    url: rotas.crm,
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
  SoftwareApplication com applicationCategory BusinessApplication. `offers` entra
  sem preço, com `priceCurrency` e a URL da página: declarar valor que a página
  não mostra seria dado inventado no schema.
*/
const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "ProgrameAi CRM",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "CRM",
  operatingSystem: "Navegador web",
  inLanguage: "pt-BR",
  description: descricao,
  url: `${site.dominio}${rotas.crm}`,
  /*
    `installUrl` aponta pro sistema em produção, não pra esta página. É o campo
    que diz ao Google que existe uma aplicação real por trás da página de venda.
  */
  installUrl: apps.crm,
  sameAs: apps.crm,
  screenshot: `${site.dominio}/projetos/crm-dashboard.png`,
  featureList: [
    "Cadastro de clientes com linha de tempo de relacionamento e follow-up agendado",
    "Pipeline de vendas em kanban, com indicador de negócio esfriando e motivo de perda",
    "Propostas numeradas e versionadas, com itens de linha e total calculado",
    "Projetos criados a partir da venda ganha, com quadro de tarefas",
    "Contratos recorrentes, parcelados e à vista, com geração automática de mensalidade",
    "Painel com MRR, previsto contra recebido, total em atraso e taxa de conversão",
  ],
  publisher: { "@type": "Organization", name: site.nome, url: `${site.dominio}/` },
  offers: {
    "@type": "Offer",
    priceCurrency: "BRL",
    url: `${site.dominio}${rotas.crm}`,
    availability: "https://schema.org/InStock",
  },
};

export default function CrmPage() {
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
        <HeroCrm />
        <ProblemaCrm />
        <PilaresCrm />
        <IndicadoresCrm />
        <DiferenciaisCrm />
        <SegurancaCrm />
        <PlanoCrm />
      </main>
      <SiteFooter />
      <WhatsappFlutuante href={cta.crm} />
    </>
  );
}
