import type { MetadataRoute } from "next";
import { rotas, site } from "@/lib/site";

/*
  As duas páginas de produto entram com prioridade alta: são elas que respondem
  por uma busca de intenção ("sistema para clínica de estética", "CRM para
  agência"), enquanto a home responde pela marca.
*/
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${site.dominio}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.dominio}${rotas.agendaCheia}`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${site.dominio}${rotas.crm}`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
