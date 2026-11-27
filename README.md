# Astartea · Portafolio de Shirley Ariza

Portafolio web de diseño de marca y gráfico. Es un sitio estático (HTML, CSS y JavaScript): no necesita instalación ni dependencias.

## Qué incluye

Todos los archivos están en una sola carpeta (sin subcarpetas) para que sea fácil subirlos a GitHub.

- `index.html`: la página completa (inicio, sobre mí, trabajos y contacto).
- `styles.css`: estilos. Los colores principales están al inicio, en `:root`.
- `main.js`: el libro para hojear, las galerías, el visor de imágenes y el cambio entre proyectos.
- Imágenes: `sazon-*.jpg` (Sazón), `pagina-XX.jpg` y `libro-pagina-XX.jpg` (Mirón), `foto-XX.jpg` (Addams), `pantalla-X.webp`, `reloj-X.webp` e `inicio-planes-presupuesto.webp` (UniPlata), `sobre-mi.jpg` y `og.jpg` (imagen para compartir el enlace).
- `uniplata.mp4`: el recorrido de la app UniPlata.

El libro "Mirón, el monstruo" usa la librería StPageFlip (`page-flip` 2.0.7) cargada desde jsDelivr, por eso necesita conexión a internet. Sus páginas son los archivos `libro-pagina-XX.jpg`.
- `404.html`, `favicon.svg`, `robots.txt`, `.nojekyll`, `.gitignore` y `LICENSE`.

## Publicar en GitHub Pages

1. En github.com crea un repositorio nuevo (por ejemplo `portafolio`) y déjalo público.
2. Sube **el contenido de esta carpeta** (no el `.zip`): en el repositorio elige *Add file > Upload files* y arrastra todos los archivos. Luego *Commit changes*.
3. Ve a *Settings > Pages*. En *Source* elige *Deploy from a branch*, en *Branch* elige `main` y la carpeta `/ (root)`, y guarda.
4. En uno o dos minutos el sitio aparece en `https://shirleyariza.github.io/Portafolio-astartea/`.
   Si nombras el repositorio `TU-USUARIO.github.io`, la dirección queda `https://TU-USUARIO.github.io/`.

## Editar

- **Textos:** en `index.html`.
- **Imágenes:** reemplaza los archivos conservando el nombre. Las rutas están en el inicio de `main.js`.
- **Contacto:** correo e Instagram, al final de `index.html` (sección `id="contacto"`).

## Vista previa al compartir el enlace

La etiqueta `og:image` de `index.html` ya apunta a `https://shirleyariza.github.io/Portafolio-astartea/og.jpg`. Si cambias el nombre del repositorio, actualiza esa dirección.

## Derechos

© 2026 Shirley Ariza. Todos los derechos reservados. Las obras que aparecen en el sitio son originales y no se pueden usar sin autorización.
