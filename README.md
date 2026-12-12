# KENTO® — Sitio web oficial

Sitio web oficial de **KENTO®**, desarrollado con HTML5, CSS3 y JavaScript puro (sin dependencias externas). Funciona como puerta de entrada minimalista hacia sus tres divisiones independientes:

- **KENTO FORM** (`/form/`): serigrafía, personalización y línea de ropa propia.
- **KENTO STUDIO** (`/studio/`): diseño y desarrollo.
- **KENTO MEDIA** (`/media/`): publicidad y marketing.

## Estructura del proyecto

```text
KENTO-/
├── index.html                  # Puerta de entrada exclusiva KENTO®
├── style.css                   # Sistema visual compartido + identidad por división
├── script.js                   # Menú móvil accesible, revelados y transiciones
├── README.md                   # Documentación y guía de actualización
├── assets/
│   ├── kento-logo.png          # Logotipo oficial actual (PNG)
│   └── images/                 # Carpetas preparadas para fotografías reales
│       ├── form/
│       │   ├── camisetas/      # Collage y muestras de camisetas
│       │   ├── sudaderas/      # Collage y muestras de sudaderas
│       │   ├── gorras/         # Collage y muestras de gorras
│       │   └── vasos-personalizados/ # Collage y muestras de vasos personalizados
│       ├── studio/
│       │   └── delicias-belen/  # Portada y cuatro vistas WebP
│       └── media/
├── form/
│   ├── index.html              # División KENTO FORM (categorías de productos)
│   └── camisetas/
│       └── index.html          # Subpágina de categoría Camisetas
├── studio/
│   ├── index.html              # Portafolio de KENTO STUDIO
│   └── delicias-belen/
│       └── index.html          # Proyecto 001
└── media/
    └── index.html              # División KENTO MEDIA
```

## Portafolio de KENTO STUDIO

En `/studio/`, toda la tarjeta «Explorar proyecto» enlaza a
`/studio/delicias-belen/`. La ficha reúne la descripción, las funcionalidades
y cuatro vistas ampliables. Solo «Visitar sitio web» abre el sitio externo en
otra pestaña. «Volver a KENTO STUDIO» regresa al portafolio.

Las dos páginas comparten la portada de `assets/images/studio/delicias-belen/`.
Inicio, Catálogo y Nuestra historia son mockups con vistas móviles ilustrativas.
Encargos es una captura del sitio publicado. La galería usa dos columnas desde
601 px y una en pantallas más pequeñas. Para probar las rutas de directorio,
sirve la raíz del repositorio con un servidor HTTP estático.

## Sistema visual provisional

- **Negro profundo:** `#08090B` (`--void`)
- **Grafito:** `#171A20` (`--graphite`)
- **Plata metálica:** `#AEB5C0` (`--silver`)
- **Blanco frío:** `#F2F3F5` (`--ice`)
- **Azul acero (único acento):** `#647C91` (`--steel`)
- **Tipografías provisionales:** `Syne` (títulos) y `Outfit` (cuerpo).

## Cómo incorporar material definitivo

1. **Logotipo oficial en SVG o PNG:**
   - Conserva o actualiza `assets/kento-logo.png`, o coloca `assets/kento-logo.svg` y actualiza el atributo `src` en `index.html`, `form/index.html`, `studio/index.html` y `media/index.html`.
2. **Tipografías definitivas:**
   - Reemplaza el enlace de Google Fonts en los `<head>` por tus archivos locales (`@font-face` en `style.css`) y ajusta las variables `--font-display` y `--font-body`.
3. **Fotografías reales de proyectos:**
   - Guarda las imágenes en `assets/images/form/`, `assets/images/studio/` y `assets/images/media/`.
   - Dentro de cada `.frame__stage` en las páginas de división, reemplaza los elementos `.frame__badge` y `.frame__hint` por:
     ```html
     <img src="../assets/images/form/proyecto-01.jpg" alt="Descripción del proyecto" loading="lazy" decoding="async" />
     ```
4. **Textos institucionales, servicios y contacto:**
   - Actualiza las secciones `Actividad`, `Servicios` y los bloques `.contact-slots` en `form/index.html`, `studio/index.html` y `media/index.html` cuando cuentes con la información comercial oficial.
