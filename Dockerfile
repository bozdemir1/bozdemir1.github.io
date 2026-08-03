# ---------- 1) Dependencies ----------
FROM node:20-alpine AS deps
WORKDIR /app

# Paket manifestolarını kopyala ve bağımlılıkları kur.
# package-lock.json olduğu için CI'da deterministic kurulum yapılır.
COPY package.json package-lock.json ./
RUN npm ci

# ---------- 2) Build ----------
FROM node:20-alpine AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# next.config.mjs'te output: 'standalone' açık.
# Build sonucu .next/standalone altında kendi node_modules'i ile birlikte
# bağımsız çalışan bir server.js oluşur.
RUN npm run build

# ---------- 3) Runner (production) ----------
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
# Next.js telemetrisini kapat (gereksiz log).
ENV NEXT_TELEMETRY_DISABLED=1

# Güvenlik: root dışı kullanıcı ile çalış.
RUN addgroup --system --gid 1001 nodejs \
 && adduser  --system --uid 1001 nextjs

# Standalone build'in ürettiği sunucu + node_modules
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
# Statik dosyalar (next/image vs. için lazım)
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
# public klasörü
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

USER nextjs

# Next.js standalone server default 3000'de dinler.
EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]
