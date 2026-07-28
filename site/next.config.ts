import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /*
    `standalone` é o que viabiliza a imagem Docker: o build copia para
    `.next/standalone` apenas os arquivos que o servidor carrega de fato, junto
    de um `server.js` mínimo, e a imagem final não precisa do `node_modules`
    inteiro. Ver `Dockerfile`.

    Export estático NÃO serve aqui: o quiz usa Server Action, que exige runtime
    Node (ver `src/app/acoes/leads.ts`). Trocar isto por `export` derruba a
    captação de lead sem quebrar o build.
  */
  output: "standalone",
};

export default nextConfig;
