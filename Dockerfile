# syntax=docker/dockerfile:1

# ---------------------------------------------------------------------------
# Estágio 1 — deps
# Só instala as dependências do npm. Fica isolado em seu próprio estágio
# para que o Docker possa cachear essa camada: se o código mudar mas o
# package.json não, o próximo build reaproveita esse estágio inteiro e
# pula a reinstalação (builds muito mais rápidos no dia a dia).
# ---------------------------------------------------------------------------
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# ---------------------------------------------------------------------------
# Estágio 2 — builder
# Recebe as dependências já instaladas, copia o código-fonte e roda o
# build de produção do Next.js (gera a saída "standalone" configurada em
# next.config.mjs).
# ---------------------------------------------------------------------------
FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# ---------------------------------------------------------------------------
# Estágio 3 — runner
# Imagem final, a que de fato vai rodar em produção/nuvem. Não tem
# TypeScript, não tem o código-fonte "cru", não tem devDependencies —
# só o servidor Next.js já compilado, os assets estáticos e o mínimo de
# node_modules que ele realmente usa em runtime.
# ---------------------------------------------------------------------------
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# Roda como usuário sem privilégios de root — boa prática de segurança em
# containers: se algo comprometer a aplicação, o processo não tem
# permissão de administrador dentro do container.
RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000

# O Docker chama este comando periodicamente para saber se o container está
# saudável. Reaproveita o endpoint /api/health que criamos — se ele parar de
# responder OK, o orquestrador (Docker/Kubernetes/etc.) sabe que precisa
# reiniciar ou substituir o container.
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost:3000/api/health || exit 1

CMD ["node", "server.js"]
