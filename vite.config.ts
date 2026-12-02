import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

/**
 * Serves backend/contact.ts through the Vite dev server, so `npm run dev`
 * exercises the real handler instead of a second process or a mock. On Vercel,
 * /api/contact.ts forwards to the same handler as a Node function.
 */
const backendEntry = fileURLToPath(new URL("./backend/contact.ts", import.meta.url));

function contactApiDev(): Plugin {
  return {
    name: "contact-api-dev",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/api/contact", async (req, res, next) => {
        if (req.method !== "POST") {
          next();
          return;
        }
        try {
          const mod = (await server.ssrLoadModule(backendEntry)) as {
            default: (request: unknown, response: unknown) => Promise<void>;
          };
          await mod.default(req, res);
        } catch (error) {
          server.config.logger.error("contact api failed in dev: " + String(error));
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json; charset=utf-8");
          }
          res.end(JSON.stringify({ error: "dev_api_failed" }));
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // Vite only exposes VITE_* to the client. The contact handler runs in Node
  // during dev, so give it the same env vars it receives on Vercel.
  const env = loadEnv(mode, process.cwd(), "");
  for (const key of ["RESEND_API_KEY", "CONTACT_TO", "CONTACT_FROM"]) {
    if (!process.env[key] && env[key]) process.env[key] = env[key];
  }

  return {
    // The UI lives in /frontend; the shared .env stays at the repo root.
    root: "frontend",
    envDir: "..",
    plugins: [react(), contactApiDev()],
    server: {
      port: 5173,
      host: true,
      // Allow the dev server to read the backend handler outside /frontend.
      fs: { allow: [".."] },
      // Editors write atomic temp files inside src/. Watching those folders made
      // the dev server die with EBUSY on Windows, so they are excluded.
      watch: { ignored: ["**/*.tmpdir/**", "**/.tmp-build/**", "**/dist/**"] },
    },
    build: {
      // Keep the Vercel-friendly output at the repo root.
      outDir: "../dist",
      emptyOutDir: true,
      rollupOptions: {
        output: {
          manualChunks: {
            three: ["three", "@react-three/fiber", "@react-three/drei"],
            react: ["react", "react-dom"],
          },
        },
      },
    },
  };
});
