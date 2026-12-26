import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { loadEnv } from "vite";

import { ask } from "./api/mini-ayoub.mjs";
import portfolio from "./src/data/portfolio.json" with { type: "json" };
export default defineConfig({
  site: process.env.SITE_URL || portfolio.profile.website,
  output: "static",
  integrations: [react(), sitemap()],
  vite: {
    plugins: [{
      name: "mini-ayoub-development-api",
      configureServer(server) {
        const env = {...loadEnv(server.config.mode, process.cwd(), ""), ...process.env};
        server.middlewares.use("/api/mini-ayoub", async (req, res) => {
          if (req.method !== "POST") { res.writeHead(405).end(); return; }
          try {
            let raw = "";
            for await (const chunk of req) {
              raw += chunk;
              if (raw.length > 100000) { res.writeHead(413).end(); return; }
            }
            const [status, payload] = await ask(JSON.parse(raw), env);
            res.writeHead(status, {"Content-Type":"application/json"}).end(JSON.stringify(payload));
          } catch { res.writeHead(400).end(); }
        });
      }
    }, {
      name: "separate-dev-dependency-cache",
      config(_, { command }) {
        // Keep production React prebundles out of the running dev server.
        if (command === "serve") return { cacheDir: "node_modules/.vite-dev" };
      },
    }],
    optimizeDeps: {
      // Pre-bundle lazy islands and effects too: discovering them on the first
      // scroll can invalidate dependency URLs that the open page already uses.
      include: [
        "react",
        "react-dom",
        "react-dom/client",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "lucide-react",
        "react-hook-form",
        "@hookform/resolvers/yup",
        "yup",
        "matter-js",
        "embla-carousel-react",
        "clsx",
        "@radix-ui/react-slot",
        "class-variance-authority",
      ],
    },
  },
  redirects: {
    "/hire-me": "/contact/",
    "/pricing": "/services/",
    "/privacy": "/privacy-policy/",
  },
});

