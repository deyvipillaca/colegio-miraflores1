// Inicia el portal como servidor accesible desde otras computadoras de la red.
// Uso: npm run servidor            (puerto 8080)
//      PUERTO=3000 npm run servidor
import { spawn } from 'node:child_process';
import { networkInterfaces } from 'node:os';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const puerto = process.env.PUERTO || process.env.PORT || '8080';
const require = createRequire(import.meta.url);
const vite = join(dirname(require.resolve('vite/package.json')), 'bin', 'vite.js');

const direcciones = Object.values(networkInterfaces()).flat()
  .filter(i => i && i.family === 'IPv4' && !i.internal).map(i => i.address);

console.log('\n=== Colegio Miraflores - modo servidor ===');
console.log(`  En esta computadora:  http://localhost:${puerto}/`);
for (const ip of direcciones) console.log(`  Desde otra máquina:   http://${ip}:${puerto}/`);
if (!direcciones.length) console.log('  (No se detectó ninguna red. Conecta la computadora a WiFi o cable.)');
console.log('  Detener: Ctrl+C\n');

const hijo = spawn(process.execPath, [vite, 'dev', '--host', '0.0.0.0', '--port', puerto, '--strictPort'], {
  cwd: raiz,
  stdio: 'inherit',
  env: { ...process.env, MIRAFLORES_RED: '1' },
});
for (const señal of ['SIGINT', 'SIGTERM']) process.on(señal, () => hijo.kill(señal));
hijo.on('exit', codigo => process.exit(codigo ?? 0));
