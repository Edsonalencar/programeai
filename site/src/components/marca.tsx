/**
 * Wordmark da marca. Grafia oficial: ProgrameAi, uma palavra, sem acento e sem
 * espaço, com o "Ai" na cor de acento. Ver identidade/design-guide.md.
 */
export function Marca({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-display font-extrabold tracking-[-0.03em] ${className}`}
    >
      Programe<span className="text-teal">Ai</span>
    </span>
  );
}

/**
 * Símbolo da marca, o mesmo desenho de public/icon.svg. Vem inline e não como
 * <img> pra não custar uma requisição nem piscar antes de carregar, igual ao
 * ícone do WhatsApp aqui embaixo.
 *
 * O teal sai do token (fill-teal), não de hex solto, que é a regra do projeto.
 * Vale saber: o arquivo em public/icon.svg está com #137F83 e o token é
 * #0E7C7B, então os dois não são exatamente a mesma cor.
 */
export function Simbolo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 128 128"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="128" height="128" rx="24" className="fill-teal" />
      <path
        d="M51.8056 91.6932C52.5172 92.2439 53.0955 92.7134 54.0158 93.4606C45.8416 98.7003 37.996 103.729 29.8667 108.94C29.8667 79.0155 29.8667 49.3784 29.8667 19.2C31.4247 20.0228 32.6539 20.6161 33.8296 21.3012C54.0035 33.056 74.1705 44.8225 94.3404 56.5843C95.2599 57.1205 96.212 57.6037 97.1118 58.1704C98.0314 58.7495 98.2854 59.4639 97.1845 60.1094C91.7982 63.268 86.435 66.4704 80.96 69.4678C80.2344 69.865 78.7539 69.4545 77.8965 68.9517C68.7146 63.5665 59.589 58.0853 50.4429 52.639C49.8584 52.2909 49.2314 52.014 48.2672 51.5218C48.186 52.5033 48.0857 53.1577 48.0845 53.8123C48.0661 63.9075 48.0882 74.0029 48.0355 84.0979C48.0191 87.2432 49.069 89.7801 51.8056 91.6932Z"
        className="fill-white"
      />
      <path
        d="M64.3039 88.4473C64.0663 86.7156 64.7441 85.7797 66.0834 85.0119C69.8384 82.8593 73.5444 80.6186 77.2243 78.3392C78.4546 77.5771 79.4623 77.5203 80.7405 78.3042C86.0044 81.5323 91.3317 84.6567 96.6255 87.8364C97.0845 88.112 97.4687 88.5123 98.2792 89.1747C86.9902 95.8789 75.9955 102.408 65.0007 108.938C64.7685 108.853 64.5362 108.769 64.304 108.684C64.304 102.003 64.304 95.3219 64.3039 88.4473Z"
        className="fill-white"
      />
    </svg>
  );
}

/**
 * Símbolo sem a placa teal atrás, o mesmo desenho de public/icon_logo.svg. É o
 * traço da marca sozinho, em teal sobre o fundo do site.
 *
 * Proporção 98x128, então a altura manda e a largura acompanha (`w-auto`).
 * Vale a mesma observação de cor do Simbolo: o arquivo em public está com
 * #137F83 e aqui o teal sai do token, #0E7C7B.
 */
export function Glifo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 98 128"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M31.2924 103.4C32.3074 104.185 33.1321 104.855 34.4449 105.921C22.7857 113.394 11.5952 120.568 0 128C0 85.3172 0 43.0447 0 0C2.2223 1.17362 3.97551 2.0199 5.6525 2.99703C34.4273 19.7634 63.1923 36.5465 91.9613 53.3228C93.2729 54.0876 94.6308 54.7767 95.9143 55.585C97.226 56.4111 97.5882 57.43 96.018 58.3507C88.3354 62.8559 80.6856 67.4236 72.8763 71.699C71.8415 72.2655 69.7297 71.68 68.5068 70.9628C55.4103 63.2817 42.3942 55.4636 29.3487 47.6954C28.5149 47.1989 27.6207 46.804 26.2454 46.1019C26.1296 47.5019 25.9865 48.4353 25.9848 49.3689C25.9585 63.7681 25.9901 78.1675 25.915 92.5664C25.8916 97.0527 27.389 100.671 31.2924 103.4Z"
        className="fill-teal"
      />
      <path
        d="M49.1192 98.7702C48.7803 96.3002 49.747 94.9654 51.6573 93.8702C57.0132 90.7999 62.2993 87.6039 67.548 84.3527C69.3029 83.2658 70.7402 83.1847 72.5633 84.3027C80.0714 88.9071 87.67 93.3637 95.2207 97.8989C95.8754 98.2921 96.4233 98.863 97.5794 99.8079C81.4775 109.37 65.7953 118.684 50.1131 127.997C49.7818 127.876 49.4505 127.756 49.1192 127.635C49.1192 118.106 49.1192 108.576 49.1192 98.7702Z"
        className="fill-teal"
      />
    </svg>
  );
}

/** Glifo do WhatsApp. lucide não tem ícone de marca, então vem inline. */
export function IconeWhatsapp({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.13-.42-2.15-1.33-.8-.71-1.33-1.59-1.48-1.89-.15-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.62-.93-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.03 1-1.03 2.44 0 1.44 1.05 2.83 1.2 3.03.15.2 2.07 3.17 5.01 4.32.7.3 1.25.48 1.68.62.7.22 1.35.19 1.86.12.56-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
      <path
        fillRule="evenodd"
        d="M12.04 2C6.6 2 2.18 6.42 2.18 11.86c0 1.74.46 3.44 1.32 4.94L2 22l5.36-1.4a9.82 9.82 0 0 0 4.68 1.19h.01c5.43 0 9.85-4.42 9.85-9.86A9.79 9.79 0 0 0 12.04 2Zm0 18.05h-.01a8.16 8.16 0 0 1-4.15-1.14l-.3-.17-3.08.81.82-3.01-.19-.31a8.14 8.14 0 0 1-1.25-4.37c0-4.51 3.67-8.18 8.18-8.18 2.18 0 4.24.85 5.78 2.4a8.13 8.13 0 0 1 2.39 5.79c0 4.51-3.67 8.18-8.19 8.18Z"
        clipRule="evenodd"
      />
    </svg>
  );
}
