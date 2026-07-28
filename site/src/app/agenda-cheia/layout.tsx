import type { Viewport } from "next";
import { Playfair_Display } from "next/font/google";

/*
  Layout da rota do Agenda Cheia. Existe por dois motivos, e os dois são de
  identidade: carregar o serifado editorial só aqui e ligar o mundo visual da
  sub-marca em volta da página inteira.

  Sobre a fonte: o design-guide da sub-marca pede a stack do sistema (Didot,
  Bodoni MT, Hoefler Text). Essa stack só existe na Apple. No Android, que é
  justamente onde o link da bio do Instagram é aberto, ela cai em Georgia e o
  serifado de alto contraste, que é o ponto da marca, desaparece. Playfair
  Display entrega o mesmo desenho em qualquer aparelho, vem self-hosted pelo
  next/font e não custa uma requisição externa. Vale atualizar o design-guide
  quando isso for confirmado.

  `data-marca` é o que faz a seleção de texto e o anel de foco virarem champagne
  dentro desta rota. Ver globals.css.
*/
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#14110f",
};

export default function AgendaCheiaLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    /*
      flex-1 e flex-col: o body do layout raiz é uma coluna flex, então sem isso
      esta div não cresce e o fundo escuro pararia na altura do conteúdo, deixando
      uma faixa branca embaixo em tela alta.
    */
    <div
      data-marca="agenda-cheia"
      className={`${playfair.variable} bg-ac-espresso text-ac-marfim flex flex-1 flex-col`}
    >
      {children}
    </div>
  );
}
