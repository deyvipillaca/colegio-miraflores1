# Colegio Miraflores en Render con base de datos en Supabase.
# En Render > Environment agrega VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY.
FROM node:24-slim
ARG VITE_SUPABASE_URL
ARG VITE_SUPABASE_PUBLISHABLE_KEY
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN test -n "$VITE_SUPABASE_URL" && test -n "$VITE_SUPABASE_PUBLISHABLE_KEY" \
  || (echo "FALTAN las variables VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY en Render > Environment" && exit 1)
RUN MIRAFLORES_NODE=1 NODE_OPTIONS=--max-old-space-size=3072 npm run build
ENV NODE_ENV=production
CMD ["node", "--max-old-space-size=300", "local/iniciar-nitro.mjs"]
