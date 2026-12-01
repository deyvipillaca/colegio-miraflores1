// Servidor de producción liviano: sirve la app ya compilada (npm run build con MIRAFLORES_NODE=1)
// y la base local PGlite en /api-local. Usa mucha menos memoria que "vite dev".
import http from 'node:http';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createLocalApi } from './server.mjs';
import { openDatabase } from './database.mjs';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const puerto = Number(process.env.PORT || process.env.PUERTO || 8080);
const interno = 3999;

const entrada = ['.output/server/index.mjs', 'dist/server/index.mjs', '.output/server/index.js']
  .map(p => join(raiz, p)).find(existsSync);
if (!entrada) {
  console.error('No se encontró la compilación. Ejecuta: MIRAFLORES_NODE=1 VITE_MODO_LOCAL=1 npm run build');
  process.exit(1);
}

// Nitro escucha en un puerto interno; este proceso atiende el puerto público.
process.env.PORT = String(interno);
process.env.NITRO_PORT = String(interno);
process.env.HOST = '127.0.0.1';
process.env.NITRO_HOST = '127.0.0.1';
await import(pathToFileURL(entrada).href);

const api = createLocalApi(openDatabase(), console, { red: true });

// Espera a que Nitro esté escuchando antes de abrir el puerto público.
for (let i = 0; i < 120; i++) {
  const listo = await new Promise(ok => {
    const r = http.get({ host: '127.0.0.1', port: interno, path: '/robots.txt' }, x => { x.resume(); ok(true); });
    r.on('error', () => ok(false));
  });
  if (listo) break;
  await new Promise(ok => setTimeout(ok, 500));
}

function reenviar(req, res) {
  const salida = http.request(
    { host: '127.0.0.1', port: interno, method: req.method, path: req.url, headers: req.headers },
    r => { res.writeHead(r.statusCode || 502, r.headers); r.pipe(res); },
  );
  salida.on('error', () => {
    if (!res.headersSent) res.writeHead(502, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('El portal se está iniciando. Recarga en unos segundos.');
  });
  req.pipe(salida);
}

http.createServer((req, res) => {
  if (req.url === '/api-local' || req.url.startsWith('/api-local/') || req.url.startsWith('/api-local?')) {
    req.url = req.url.slice('/api-local'.length) || '/';
    if (!req.url.startsWith('/')) req.url = '/' + req.url;
    return api(req, res);
  }
  reenviar(req, res);
}).listen(puerto, '0.0.0.0', () => {
  console.log(`Colegio Miraflores en línea en el puerto ${puerto}`);
});
