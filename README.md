# Colegio Miraflores

Portal escolar para gestionar matrículas, asistencia y reclamos.

## Abrir en Windows

1. Descomprime el ZIP y abre la carpeta `colegio-miraflores`, donde están `package.json` y `package-lock.json`.
2. Con Node.js 24 instalado, abre CMD en esa carpeta y ejecuta:

   ```cmd
   npm.cmd ci
   npm.cmd run dev
   ```

3. Abre la dirección que aparece junto a **Local:**, normalmente [http://127.0.0.1:8080/](http://127.0.0.1:8080/). Mantén CMD abierta.
4. Pulsa **Ingresar → Cuentas de demostración → Administración → Ingresar**.

Si vas a actualizar una carpeta que ya contiene el proyecto, detén Vite con Ctrl+C antes de copiar los archivos corregidos. Ejecuta de nuevo `npm.cmd ci` para instalar la dependencia de la base local.

## Publicar en Internet con Render

1. Sube esta carpeta a un repositorio de GitHub.
2. Entra a [render.com](https://render.com), crea una cuenta con GitHub y pulsa **New → Blueprint**.
3. Elige el repositorio. Render lee `render.yaml`, construye el `Dockerfile` y publica el portal en una dirección como `https://colegio-miraflores.onrender.com`.

En el plan gratuito el servidor se duerme tras 15 minutos sin visitas (la primera carga tarda cerca de un minuto) y los datos vuelven a los de demostración cada vez que se reinicia. Para conservarlos, cambia a un plan de pago y añade un disco montado en `/app/datos-locales`.

## Modo servidor (abrir desde cualquier máquina)

Una computadora hace de servidor y las demás (PC, laptop, celular) abren el portal desde el navegador. Todas deben estar en la misma red WiFi o cable.

**Windows:** doble clic en `iniciar-servidor.bat`. La primera vez instala dependencias y abre el puerto 8080 en el firewall (acepta el permiso).

**Linux / macOS:** `./iniciar-servidor.sh`

**Manual (cualquier sistema):**

```cmd
npm.cmd ci
npm.cmd run servidor
```

La terminal muestra las direcciones, por ejemplo:

```
  En esta computadora:  http://localhost:8080/
  Desde otra máquina:   http://192.168.1.25:8080/
```

Abre la segunda dirección en las otras máquinas. Para otro puerto: `set PUERTO=3000` (CMD) o `PUERTO=3000 npm run servidor` (Linux/macOS).

**Con Docker (cualquier servidor o VPS):**

```sh
docker compose up -d --build
```

El portal queda en `http://IP-DEL-SERVIDOR:8080/` y los datos se guardan en el volumen `datos`.

Notas:

- Las cuentas de demostración usan una contraseña pública. Usa este modo solo en redes de confianza y con datos ficticios; no lo expongas a Internet sin cambiar las contraseñas.
- El escáner QR con cámara necesita HTTPS en navegadores de otras máquinas. Por `http://IP:8080` la cámara solo funciona en la propia computadora servidor (`localhost`). Para usarla en otros equipos, publica el servidor detrás de un proxy con HTTPS (Caddy, Nginx, Cloudflare Tunnel).
- Si otra máquina no conecta, revisa que el firewall permita el puerto 8080 y que ambas estén en la misma red.

## Cuentas de demostración

En el formulario de ingreso, elige un perfil para rellenar el correo y la contraseña. Todas las cuentas iniciales usan la contraseña `Miraflores2026!`.

| Perfil | Correo |
| --- | --- |
| Administración | admin@miraflores.test |
| Secretaría | secretaria@miraflores.test |
| Docente | docente@miraflores.test |
| Auxiliar | auxiliar@miraflores.test |
| Tesorería | tesoreria@miraflores.test |
| Dirección | director@miraflores.test |
| Apoderado | apoderado@miraflores.test |

## Modo local

El servidor inicia un PostgreSQL embebido (PGlite), aplica las migraciones del proyecto y crea los datos de demostración en el primer arranque. Los registros y los archivos adjuntos se guardan en `datos-locales/`. Conserva esa carpeta para conservar los datos al actualizar.

Las cuentas son locales. El acceso con Google o Lovable y la recuperación de contraseña por correo requieren la configuración externa. La portada muestra el escudo en local porque el ZIP de la exportación solo contiene la referencia a la foto alojada en Lovable. El servidor local es para demostraciones y se abre desde la propia computadora. Usa datos ficticios.

## Conexión externa existente

Si quieres usar el proyecto Supabase de la exportación, configura `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY` en `.env.local` y reinicia Vite. Se usarán las cuentas y datos de ese proyecto. La base local y la base externa guardan sus registros por separado.

## Pruebas del proyecto

```cmd
npm.cmd test
```

## Entrega del Sprint 2

Con el portal iniciado en modo local, abre [Swagger UI](http://127.0.0.1:8080/api-local/docs). Usa `POST /auth/v1/token` con `grant_type=password` y una cuenta de demostración. Copia el valor `access_token` en **Authorize** para probar los recursos protegidos. Si Vite usa otro puerto, cambia el puerto en la dirección.

| Entregable | Ubicación |
| --- | --- |
| Arquitectura, criterios de aceptación y tareas técnicas | [docs/SDD.md](docs/SDD.md) |
| Contrato OpenAPI 3.1 | [docs/openapi.json](docs/openapi.json) |
| Resultados, cobertura y planes de base de datos | [docs/VALIDACION.md](docs/VALIDACION.md) |
| Automatización de pruebas y compilación | [.github/workflows/sprint2.yml](.github/workflows/sprint2.yml) |

```cmd
npm.cmd run test:sprint2
npm.cmd test
npm.cmd run build
```

Jest genera el informe navegable en `coverage/sprint2/index.html`. En el ZIP se incluye una copia del informe generado en `docs/evidencias/cobertura-html/index.html`. El modo local se ejecuta con `npm.cmd run dev`. El build de producción corresponde al despliegue con el backend Supabase configurado.
