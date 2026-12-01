# Portal Colegio Miraflores en modo servidor (base PGlite incluida).
FROM node:24-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
ENV MIRAFLORES_RED=1 \
    PORT=8080 \
    MIRAFLORES_DATA_DIR=/app/datos-locales
EXPOSE 8080
VOLUME ["/app/datos-locales"]
CMD ["node", "local/servidor.mjs"]
