// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { loadEnv, type Plugin } from "vite";

function localData(): Plugin {
  return {
    name: "miraflores-local",
    async configureServer(server) {
      const env = loadEnv(server.config.mode, server.config.envDir || server.config.root, "VITE_");
      if (env.VITE_SUPABASE_URL && env.VITE_SUPABASE_PUBLISHABLE_KEY) return;
      const { installLocalApi } = await import("./local/server.mjs");
      installLocalApi(server);
    },
  };
}

export default defineConfig({
  vite: {
    plugins: [localData()],
    server: {
      // Modo servidor: acepta cualquier nombre de host (IP de la red, dominio propio).
      ...(process.env.MIRAFLORES_RED === "1" ? { allowedHosts: true as const } : {}),
      fs: { deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "**/datos-locales/**"] },
    },
  },
  // Servidor de producción (Render/Docker): compila para Node en lugar de Cloudflare.
  ...(process.env.MIRAFLORES_NODE === "1" ? { nitro: { preset: "node-server" } } : {}),
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
