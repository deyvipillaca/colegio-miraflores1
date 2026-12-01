// Inicia la app compilada (modo Supabase). Render define PORT.
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
process.env.SUPABASE_URL ||= process.env.VITE_SUPABASE_URL;
process.env.SUPABASE_PUBLISHABLE_KEY ||= process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
process.env.HOST ||= '0.0.0.0';

const entrada = ['.output/server/index.mjs', 'dist/server/index.mjs', '.output/server/index.js']
  .map(p => join(raiz, p)).find(existsSync);
if (!entrada) { console.error('No se encontró la compilación.'); process.exit(1); }
console.log('Colegio Miraflores (Supabase) iniciando en el puerto ' + (process.env.PORT || 3000));
await import(pathToFileURL(entrada).href);
