# co-Wecan.lab — Academia Online de Desarrollo Web

Proyecto web **frontend multipágina** correspondiente a la **Fase 1** de la academia online **co-Wecan.lab**, construido siguiendo una arquitectura modular **Sass 7-1**, diseño **Mobile First**, criterios de accesibilidad **WCAG 2.2 AA** y optimización **SEO técnico** para compilación estática con **Vite**.

> **Estado del proyecto:** Fase 1 (frontend académico estático). No incluye backend, base de datos ni autenticación real en servidor (previstos para una futura Fase 2 independiente).

## Vista previa

[![Vista previa de co-Wecan.lab](./docs/preview-co-wecan-lab.png)](https://neusgil.github.io/CO-WECAN.LAB/)

🌐 **[Ver demo online](https://neusgil.github.io/CO-WECAN.LAB/)**

---

## Stack tecnológico (Fase 1)

- **HTML5:** marcado semántico en 17 páginas independientes.
- **CSS3 / Sass (`sass ^1.105.1`):** arquitectura **7-1** (`abstracts`, `base`, `components`, `layout`, `pages`) con dos hojas de entrada (`style.scss` para la portada y `academy.scss` para el resto de vistas).
- **JavaScript (ES6+ modular):** interactividad del menú responsive, fondo binario animado, filtros dinámicos de cursos y blog, cálculo en vivo de matrícula múltiple, validación de formularios y selector accesible de visibilidad de contraseña.
- **Vite (`vite ^8.3.0`):** entorno de desarrollo y compilación multipágina configurado en `vite.config.mjs` (`base: "./"`).
- **Tipografías locales (`.woff2`):** `JetBrains Mono` y `IBM Plex Mono` con `font-display: swap`.

---

## Mapa de páginas (17 vistas HTML)

### Navegación principal e identidad
- `index.html` — Portada minimalista a pantalla completa (`100dvh`, sin scroll) con acceso a la academia y al registro.
- `home.html` — Página principal de presentación de co-Wecan.lab, propuesta formativa, cursos destacados y últimas noticias.
- `quienes-somos.html` — Presentación del proyecto educativo, foto grupal y fichas del equipo docente (5 profesores).

### Formación (Catálogo y detalle)
- `cursos.html` — Catálogo completo con mural SVG de relieves luminosos y filtros interactivos por categoría.
- `curso-diseno-ia.html` — Ficha de detalle del curso de **Diseño UI/UX con Inteligencia Artificial** (`190 €`).
- `curso-antigravity.html` — Ficha de detalle del curso de **Programación Asistida con Antigravity** (`240 €`).
- `curso-frontend.html` — Ficha de detalle del **Máster en Desarrollo Web Frontend** (`390 €`, con doble tutoría docente).
- `curso-backend.html` — Ficha de detalle del **Máster en Desarrollo Backend** (`420 €`).

### Actualidad técnica (Blog y artículos)
- `blog.html` — Listado de noticias técnicas con filtros interactivos y fotografía temática tipo prensa.
- `noticia-antigravity.html` — Artículo sobre flujos de desarrollo asistido con Antigravity.
- `noticia-chrome.html` — Artículo sobre novedades de Chrome y ecosistema web.
- `noticia-sass-arquitectura.html` — Artículo sobre arquitectura CSS escalable con Sass 7-1.
- `noticia-seguridad-django.html` — Artículo sobre seguridad web y buenas prácticas orientadas a Django.

### Acceso, matrícula, contacto y legal
- `registro.html` — Formulario de matrícula con campo opcional de web/portfolio y selección combinada de 1 a 4 cursos con suma de importe en tiempo real (admite preselección por parámetro `?curso=`).
- `login.html` — Acceso de alumnado con botón SVG accesible de mostrar/ocultar contraseña (`aria-pressed`).
- `contacto.html` — Datos de razón social y domicilio social de la academia online, mapa integrado y vías de contacto.
- `aviso-legal.html` — Información legal, condiciones de uso y privacidad académica.

---

## Alcance funcional y seguridad (Fase 1 vs. Fase 2)

- **Funcionalidades reales en cliente:** navegación multipágina, menú desplegable responsive, filtros de cursos y noticias, cálculo dinámico del total de cursos seleccionados en `registro.html`, preselección por URL (`?curso=`), validación HTML5/JS en formularios y alternancia accesible de visibilidad de contraseña en `login.html`.
- **Funcionalidades simuladas:** el envío de los formularios de matrícula (`registro.html`) y acceso (`login.html`) ofrece respuesta visual en el navegador sin conexión a backend ni persistencia insegura en `localStorage` ni secretos expuestos en cliente.
- **Fase 2 (fuera de alcance actual):** integración futura e independiente con Django, Python, base de datos, autenticación real, panel de administración y API REST.

---

## Responsive, accesibilidad y SEO aplicados

- **Diseño Mobile First:** base en `375 px` y breakpoints adaptativos en `768 px` (tablet) y `1200 px` (desktop), con control de desbordamientos horizontales y jerarquía de espaciados entre bloques y footer.
- **Accesibilidad (criterios WCAG 2.2 AA):** HTML semántico, indicadores de foco visibles, etiquetas `<label>` asociadas a sus controles, atributos `aria-expanded` / `aria-pressed` en componentes interactivos y textos alternativos descriptivos en imágenes.
- **SEO técnico:** jerarquía única de `<h1>` y subtítulos por página, `<title>`, `<meta name="description">`, `<link rel="canonical">`, `og:url` y `og:image` en las páginas públicas, directiva `noindex, follow` en páginas utilitarias/legales (`login.html`, `registro.html`, `aviso-legal.html`), archivos `robots.txt` y `sitemap.xml` en `public/`, dimensiones explícitas (`width` y `height`) en todas las imágenes y marcado estructurado **Schema.org (`JSON-LD`)** en `home.html` (`EducationalOrganization`), las 4 fichas `curso-*.html` (`Course` + `Offer`) y las 4 noticias `noticia-*.html` (`BlogPosting`).

---

## Estructura del proyecto

```text
co-wecan-academy/
├── index.html
├── home.html
├── quienes-somos.html
├── cursos.html
├── curso-diseno-ia.html
├── curso-antigravity.html
├── curso-frontend.html
├── curso-backend.html
├── blog.html
├── noticia-antigravity.html
├── noticia-chrome.html
├── noticia-sass-arquitectura.html
├── noticia-seguridad-django.html
├── registro.html
├── login.html
├── contacto.html
├── aviso-legal.html
├── package.json
├── package-lock.json
├── vite.config.mjs
├── README.md
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── fonts/
│   │   ├── ibm-plex-mono/
│   │   └── jetbrains-mono/
│   ├── icons/
│   └── images/
└── src/
    ├── js/
    │   ├── binary-background.js
    │   ├── blog-filters.js
    │   ├── course-filters.js
    │   ├── forms-demo.js
    │   └── navigation.js
    └── sass/
        ├── style.scss
        ├── academy.scss
        ├── abstracts/
        ├── base/
        ├── components/
        ├── layout/
        └── pages/
```

---

## Instalación y compilación local

Requisitos previos: **Node.js** y **npm**.

```bash
# 1. Instalar dependencias
npm install

# 2. Arrancar el servidor de desarrollo local
npm run dev

# 3. Generar la compilación estática de producción en dist/
npm run build

# 4. Previsualizar localmente la compilación generada en dist/
npm run preview
```

> **Nota sobre despliegue estático (GitHub Pages):** el archivo `vite.config.mjs` ya define `base: "./"` y todas las entradas HTML en `build.rollupOptions.input`, por lo que la carpeta `dist/` generada con `npm run build` está preparada para servirse tanto en raíz como en subruta de repositorio.

---

## Enlaces del proyecto

- **Repositorio en GitHub:** [Neusgil/CO-WECAN.LAB](https://github.com/Neusgil/CO-WECAN.LAB)
- **GitHub Pages:** [co-Wecan.lab en vivo](https://neusgil.github.io/CO-WECAN.LAB/)
