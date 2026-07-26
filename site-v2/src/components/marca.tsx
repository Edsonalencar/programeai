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
