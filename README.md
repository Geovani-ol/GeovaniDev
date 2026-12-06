# David Geovani Olvera Lobato · CV / Portafolio

CV web y portafolio personal de **David Geovani Olvera Lobato**, estudiante de Ingeniería en Sistemas Computacionales en el Instituto Tecnológico de Morelia. Reúne mi experiencia, mis proyectos, mi formación y mis habilidades en una sola página, con un diseño oscuro y acentos en verde menta.

## ✨ Secciones

- **Portada:** presentación, resumen profesional, foto y enlaces (GitHub, LinkedIn).
- **Resumen rápido:** logros clave en cifras.
- **Experiencia:** línea de tiempo (instructor de Python, programación competitiva, representante nacional en Prototipos Tecnológicos).
- **Proyectos:** Cinecom como destacado, más Raíz Verde, TaskFlow, Librería, Mis XV, Papelería Lobato y Conoce México, con capturas, stack y enlaces a demo y código.
- **Formación y habilidades:** estudios, certificaciones, tecnologías por categoría e idiomas.
- **Contacto:** correo, LinkedIn, GitHub y descarga del CV en PDF.

## 🛠️ Tecnologías

- [Astro](https://astro.build) con `astro:assets` para optimizar imágenes (WebP).
- CSS propio con variables de diseño, sin librerías de componentes.
- Fuentes: Space Grotesk, Inter y JetBrains Mono.
- Animaciones al hacer scroll con `IntersectionObserver` (respeta `prefers-reduced-motion`).
- Diseño responsivo para escritorio y móvil.

## 📁 Estructura

```text
/
├── public/
│   └── CV-David-Geovani-Olvera-Lobato.pdf   # CV que se descarga desde la página
├── src/
│   ├── assets/
│   │   ├── foto.jpeg
│   │   └── projects/                        # capturas de los proyectos
│   ├── components/
│   │   └── Icon.astro                       # íconos SVG
│   ├── data/
│   │   └── cv.ts                            # todo el contenido del CV
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css
└── package.json
```

## ✏️ Editar el contenido

Todo el texto vive en [`src/data/cv.ts`](src/data/cv.ts): perfil, cifras, experiencia, formación, habilidades, idiomas y proyectos.

- **Agregar un proyecto:** añade un objeto al arreglo `projects` (y, si tiene captura, guárdala en `src/assets/projects/` e impórtala arriba del archivo).
- **Actualizar el PDF:** reemplaza `public/CV-David-Geovani-Olvera-Lobato.pdf` manteniendo el mismo nombre.

## 🚀 Ejecutar en local

Requiere Node.js 22.12 o superior.

```sh
pnpm install
pnpm dev        # servidor local en http://localhost:4321
pnpm build      # genera el sitio en ./dist
pnpm preview    # previsualiza la versión de producción
```

## 📬 Contacto

- GitHub: [Geovani-ol](https://github.com/Geovani-ol)
- LinkedIn: [David Geovani Olvera Lobato](https://www.linkedin.com/in/david-geovani-olvera-lobato-084459397)
