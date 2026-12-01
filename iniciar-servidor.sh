#!/usr/bin/env sh
# Inicia el portal en Linux o macOS, accesible desde otras máquinas de la red.
cd "$(dirname "$0")"
command -v node >/dev/null || { echo "Instala Node.js 24 (https://nodejs.org)"; exit 1; }
[ -d node_modules ] || npm ci
exec npm run servidor
