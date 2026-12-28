import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { copyFileSync, mkdirSync } from "node:fs";
import { fileURLToPath, URL } from "node:url";
import path from "node:path";

const SPA_ROUTES = [
  "mi_primer_huerto",
  "tu_primer_brote",
  "tu_primera_cosecha",
  "contacto",
  "semilla",
  "checkout",
  "checkout_curso",
  "checkout_guia",
  "tu_comienzo",
  "soluciones_dpap",
  "la_bestia",
  "terminos_de_uso",
];

function isSpaRoute(url: string) {
  const clean = url.replace(/\/+$/, "") || "/";
  return SPA_ROUTES.some(route => clean === `/${route}`);
}

function spaRouteCopies(): Plugin {
  return {
    name: "spa-route-copies",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url?.split("?")[0] ?? "";
        if (isSpaRoute(url)) req.url = "/index.html";
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url?.split("?")[0] ?? "";
        if (isSpaRoute(url)) req.url = "/index.html";
        next();
      });
    },
    closeBundle() {
      const dist = path.resolve("dist");
      for (const route of SPA_ROUTES) {
        mkdirSync(path.join(dist, route), { recursive: true });
        copyFileSync(path.join(dist, "index.html"), path.join(dist, route, "index.html"));
      }
    },
  };
}

// base '/' es lo correcto para el dominio raíz delpatioalplato.com en GitHub Pages.
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss(), spaRouteCopies()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
});
