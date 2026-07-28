# syntax=docker/dockerfile:1
#
# Imagem de produção do site. Build a partir DESTA pasta:
#   docker build -f site/Dockerfile site
#
# Depende de `output: "standalone"` no next.config.ts. Sem ele, `.next/standalone`
# não existe e o estágio final falha ao copiar.
#
# Nenhuma variável entra em build-time: o site não tem nenhuma `NEXT_PUBLIC_`, e
# tudo que ele lê (destino do lead, SMTP) é lido dentro da Server Action, em
# tempo de execução. Isso é o que permite trocar uma credencial reiniciando o
# container, sem reconstruir imagem.

FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:22-alpine AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# O build é o portão de qualidade da imagem: ele roda o TypeScript, e build que
# falha não publica imagem nenhuma.
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

# Usuário sem privilégio: o processo não precisa de root e o container fica
# atrás de um proxy exposto à internet.
RUN addgroup -g 1001 -S nodejs && adduser -S nextjs -u 1001

# `server.js` não serve `public` nem `.next/static` sozinho: as duas pastas
# precisam ser copiadas para dentro do standalone (documentado em
# next/dist/docs/.../next-config-js/output.md). Sem isto, a página sobe sem CSS,
# sem fonte e sem imagem.
COPY --from=build --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=build --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=build --chown=nextjs:nodejs /app/public ./public

USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
