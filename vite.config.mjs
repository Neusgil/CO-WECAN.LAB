import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const fromRoot = (relativePath) =>
  fileURLToPath(new URL(relativePath, import.meta.url));

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        main: fromRoot("./index.html"),
        home: fromRoot("./home.html"),
        quienesSomos: fromRoot("./quienes-somos.html"),
        cursos: fromRoot("./cursos.html"),
        cursoAntigravity: fromRoot("./curso-antigravity.html"),
        cursoDisenoIa: fromRoot("./curso-diseno-ia.html"),
        cursoFrontend: fromRoot("./curso-frontend.html"),
        cursoBackend: fromRoot("./curso-backend.html"),
        blog: fromRoot("./blog.html"),
        noticiaAntigravity: fromRoot("./noticia-antigravity.html"),
        noticiaChrome: fromRoot("./noticia-chrome.html"),
        noticiaSass: fromRoot("./noticia-sass-arquitectura.html"),
        noticiaDjango: fromRoot("./noticia-seguridad-django.html"),
        registro: fromRoot("./registro.html"),
        login: fromRoot("./login.html"),
        contacto: fromRoot("./contacto.html"),
        avisoLegal: fromRoot("./aviso-legal.html"),
      },
    },
  },
});
