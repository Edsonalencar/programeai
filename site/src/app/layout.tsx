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
/*
  Lidera pelo resultado, engenharia entra como prova no fim. Modelo de operação
  não entra: como o serviço é entregue não é o que faz alguém clicar.
  Regra em _memoria/preferencias.md.
*/
const descricao =
  "Sites, sistemas, CRM e automações sob medida que trazem cliente, organizam a operação e não caem quando você mais precisa. Feito por quem tem mais de 5 anos construindo sistemas de alta criticidade.";

const tituloSocial =
  "ProgrameAi | Software sério que vira resultado pro seu negócio";

export const metadata: Metadata = {
  metadataBase: new URL(site.dominio),
  title: "ProgrameAi | Desenvolvimento de software sob medida para o seu negócio",
  description: descricao,
  authors: [{ name: "Edson Cesar de Alencar" }],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  /*
    Os arquivos vivem em public/, não em app/. O app/favicon.ico do scaffold
    saiu porque no App Router ele gera a rota /favicon.ico e vence o de public,
    o que fazia o ícone da marca nunca aparecer.
    SVG declarado primeiro: navegador moderno prefere o vetorial e o .ico fica
    de reserva pra quem não suporta.
    Os dois saem de public/icon_logo.svg, que é a marca original. O .ico carrega
    de 16 a 256 px pro navegador pegar o tamanho pronto em vez de reduzir o
    maior e embaçar o traço fino da marca.
  */
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48 64x64 128x128 256x256" },
    ],
  },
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
