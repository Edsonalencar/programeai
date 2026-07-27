import Image from "next/image";

/*
  Moldura de janela em volta de um print de sistema.

  É a exceção à regra do projeto de montar interface com div e nunca com imagem.
  A regra existe pra não depender de print quando a tela é só ilustração de uma
  ideia. Aqui é o contrário: a captura é a prova de que o sistema existe e está
  rodando, e um mockup desenhado provaria o oposto.

  Todo print vem de dados de demonstração, sem nome, telefone ou documento de
  pessoa real.
*/

type Props = {
  src: string;
  alt: string;
  /**
   * Dimensões reais do arquivo, não uma proporção estimada. É isso que reserva
   * a altura certa antes da imagem chegar: proporção errada faz a página pular
   * no meio da leitura.
   */
  largura: number;
  altura: number;
  /** Ligar só na primeira imagem visível da página, nunca em várias. */
  prioridade?: boolean;
  sizes: string;
  /** `escuro` troca o chrome da janela pra fundo escuro. */
  tema?: "claro" | "escuro";
  className?: string;
};

const temas = {
  claro: {
    moldura: "border-line bg-white shadow-[0_40px_80px_-45px_rgba(11,18,32,0.35)]",
    barra: "border-line bg-mist",
    ponto: "bg-line",
  },
  escuro: {
    moldura: "border-white/10 bg-white/5 shadow-[0_40px_90px_-45px_rgba(0,0,0,0.7)]",
    barra: "border-white/10 bg-white/5",
    ponto: "bg-white/20",
  },
} as const;

export function Tela({
  src,
  alt,
  largura,
  altura,
  prioridade = false,
  sizes,
  tema = "claro",
  className = "",
}: Props) {
  const estilo = temas[tema];

  return (
    <div
      className={`overflow-hidden rounded-2xl border ${estilo.moldura} ${className}`}
    >
      <div
        className={`flex items-center gap-1.5 border-b px-4 py-2.5 ${estilo.barra}`}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`h-2.5 w-2.5 rounded-full ${estilo.ponto}`}
          />
        ))}
      </div>
      <Image
        src={src}
        alt={alt}
        width={largura}
        height={altura}
        sizes={sizes}
        priority={prioridade}
        className="block h-auto w-full"
      />
    </div>
  );
}
