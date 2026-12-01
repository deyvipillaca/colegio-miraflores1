# Portal Colegio Miraflores: se compila una vez y se sirve con poca memoria (cabe en 512 MB).
FROM node:24-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
# Compilación para Node con la base local incluida.
RUN MIRAFLORES_NODE=1 VITE_MODO_LOCAL=1 NODE_OPTIONS=--max-old-space-size=3072 npm run build
ENV NODE_ENV=production \
    PORT=8080 \
    MIRAFLORES_DATA_DIR=/app/datos-locales
EXPOSE 8080
VOLUME ["/app/datos-locales"]
CMD ["node", "--max-old-space-size=200", "local/produccion.mjs"]
