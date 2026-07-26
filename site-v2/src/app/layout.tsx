import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/*
  Domínio de atuação (fintech, healthtech) aparece como credencial do fundador,
  não como nicho da empresa. A ProgrameAi constrói sites, sistemas e automações
  pra qualquer negócio; oferta de segmento é produto, com landing page própria.
*/
const descricao =
  "A ProgrameAi cria sites, sistemas, CRM e automações sob medida. Fundada por Edson Cesar de Alencar, engenheiro com mais de 5 anos em sistemas de alta criticidade. Mossoró/RN e atendimento remoto para todo o Brasil.";

const tituloSocial =
  "ProgrameAi | Software sério que vira resultado pro seu negócio";

export const metadata: Metadata = {
  metadataBase: new URL(site.dominio),
  title: "ProgrameAi | Desenvolvimento de software sob medida em Mossoró/RN",
  description: descricao,
  authors: [{ name: "Edson Cesar de Alencar" }],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    type: "website",
    siteName: site.nome,
    locale: "pt_BR",
    url: "/",
    title: tituloSocial,
    description: descricao,
  },
  twitter: {
    card: "summary_large_image",
    title: tituloSocial,
    description: descricao,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* text-corpo é a base da escala: o que eu não dimensionar herda 17px */}
      <body className="text-corpo flex min-h-full flex-col">{children}</body>
    </html>
  );
}
