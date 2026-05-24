import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig, type Plugin, type ViteDevServer } from "vite";

// Dev-only storage proxy: resolves /storage/* paths via signed URLs during local development.
// This code is NOT included in the production build.
function storageProxyPlugin(): Plugin {
  return {
    name: "storage-proxy",
    configureServer(server: ViteDevServer) {
      server.middlewares.use("/storage", async (req, res) => {
        const key = req.url?.replace(/^\//, "");
        if (!key) { res.writeHead(400); res.end("Missing key"); return; }

        const forgeBaseUrl = (process.env.BUILT_IN_FORGE_API_URL || "").replace(/\/+$/, "");
        const forgeKey = process.env.BUILT_IN_FORGE_API_KEY;
        if (!forgeBaseUrl || !forgeKey) { res.writeHead(500); res.end("Not configured"); return; }

        try {
          const url = new URL("v1/storage/presign/get", forgeBaseUrl + "/");
          url.searchParams.set("path", key);
          const resp = await fetch(url, { headers: { Authorization: `Bearer ${forgeKey}` } });
          if (!resp.ok) { res.writeHead(502); res.end("Backend error"); return; }
          const { url: signed } = (await resp.json()) as { url: string };
          res.writeHead(307, { Location: signed, "Cache-Control": "no-store" });
          res.end();
        } catch { res.writeHead(502); res.end("Proxy error"); }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), storageProxyPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    port: 3000,
    strictPort: false,
    host: true,
    allowedHosts: [
      "localhost",
      "127.0.0.1",
    ],
  },
});
