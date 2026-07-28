import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/*
  Liberado para todo mundo, e os robôs de IA declarados um a um.

  Por que declarar, se `*` já libera: permissão explícita é a diferença entre
  "não bloqueado" e "convidado", e protege contra bloqueio herdado de CDN, de
  firewall ou de configuração futura. Isso importa aqui mais do que na média:
  um cliente já chegou à ProgrameAi por recomendação do ChatGPT, então rastreio
  de IA é canal de aquisição, não curiosidade.

  `Google-Extended` NÃO afeta a busca do Google. Ele controla só o uso do
  conteúdo no Gemini e nas respostas geradas, e bloqueá-lo tiraria a ProgrameAi
  justamente de onde ela já provou que é citada.

  Se algum desses robôs virar problema (banda, raspagem abusiva), o lugar de
  tratar é este: sai da lista e entra numa regra de `disallow`.
*/
const ROBOS_DE_IA = [
  "GPTBot", // OpenAI, rastreio amplo
  "OAI-SearchBot", // busca do ChatGPT
  "ChatGPT-User", // acesso disparado por um usuário dentro do chat
  "ClaudeBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended", // Gemini e respostas geradas, não a busca
  "Applebot-Extended",
  "meta-externalagent",
  "Bytespider",
  "cohere-ai",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...ROBOS_DE_IA.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: `${site.dominio}/sitemap.xml`,
    // Domínio canônico. O www redireciona para cá no Traefik (ver o compose);
    // declarar aqui evita que um rastreador trate os dois como sites diferentes.
    host: site.dominio,
  };
}
