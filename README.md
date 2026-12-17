# KENTO® — Sitio web oficial

Sitio multipágina en español construido con HTML, CSS y JavaScript puro.
No requiere instalación ni compilación. Las fuentes Syne y Outfit se solicitan
a Google Fonts y cuentan con alternativas locales del sistema.

## Navegación

| Ruta | Contenido |
| --- | --- |
| `/` | Portada y acceso a las tres divisiones |
| `/form/` | KENTO FORM y categorías de producto |
| `/form/camisetas/` | Anime Series |
| `/form/sudaderas/` | Football Series |
| `/form/gorras/` | Gaming & Anime Series |
| `/form/vasos-personalizados/` | Avance de vasos personalizados · Coming Soon |
| `/studio/` | Portafolio de KENTO STUDIO |
| `/studio/delicias-belen/` | Proyecto 001 · Delicias Belén |
| `/media/` | KENTO MEDIA · Coming Soon |

Cada ruta tiene su propio `index.html`. Para probar la navegación, sirve la raíz
del repositorio mediante un servidor HTTP estático con índices de directorio.
Si ya tienes Python 3 instalado, puedes usar `python -m http.server 8000 --bind 127.0.0.1`
y abrir `http://127.0.0.1:8000/`.

## Recursos compartidos

- `style.css` define la identidad visual, los fondos, las galerías y el diseño adaptable.
- `script.js` gestiona el menú móvil, el visor, las transiciones, el indicador de lectura y WHITE IGNITION.
- `assets/kento-logo.png` contiene el logotipo. Las imágenes de las divisiones se organizan en `assets/images/`.
- La navegación y los enlaces de contacto están en el HTML de cada página.

## Funcionamiento y comprobaciones

El contenido se muestra por defecto. Sin JavaScript, los enlaces de navegación
quedan visibles en móvil y cada muestra abre su imagen directamente.
Con JavaScript, el visor se cierra con el botón, Escape o un clic en el fondo.

Las apariciones de secciones son opcionales. WHITE IGNITION ajusta su recorrido
al tamaño de la pantalla mediante ResizeObserver o el evento de redimensionamiento.
El sitio respeta la preferencia de movimiento reducido.

Al revisar cambios, comprueba las nueve rutas con y sin JavaScript, el menú
con teclado, el visor y los enlaces de regreso. Conserva la identificación de
las muestras digitales y el aviso sobre las vistas móviles ilustrativas de
Delicias Belén. La imagen de Encargos es una captura del sitio publicado.

## Publicación y rastreo

El dominio oficial es [kento17.vercel.app](https://kento17.vercel.app/).
Vercel está conectado a la rama `main` de [kento-17/KENTO-](https://github.com/kento-17/KENTO-).
Un push puede iniciar un despliegue de producción y requiere autorización.

`vercel.json` configura un sitio estático sin dependencias. Su comando de
empaquetado usa GNU cp en Linux y conserva la estructura de directorios en
una carpeta nueva `dist/`. Solo se sirven los HTML previstos, CSS, JavaScript,
archivos públicos de rastreo y recursos gráficos seleccionados. Si incorporas
rutas o tipos de archivo nuevos, revisa la lista de inclusión. Mantén fuera
de esos directorios cualquier recurso privado. La salida no debe versionarse.

Los directorios usan barra final. `404.html` usa rutas desde la raíz para
funcionar también en enlaces rotos anidados. Los recursos de `/assets/`
se almacenan por un día. Los demás archivos se revalidan en cada solicitud.
La política de seguridad admite el código local, las texturas integradas y
las fuentes de Google. Revisa las cabeceras al añadir nuevos orígenes.

### Páginas del sitemap y recursos para compartir

| Ruta indexable | Imagen existente para compartir |
| --- | --- |
| `/` | `assets/kento-logo.png` |
| `/form/` | `assets/images/form/camisetas/camisetas-collage.jpg` |
| `/form/camisetas/` | `assets/images/form/camisetas/camisetas-collage.jpg` |
| `/form/sudaderas/` | `assets/images/form/sudaderas/sudaderas-collage.jpg` |
| `/form/gorras/` | `assets/images/form/gorras/gorras-collage.webp` |
| `/studio/` | `assets/images/studio/delicias-belen/delicias-belen-cover.webp` |
| `/studio/delicias-belen/` | `assets/images/studio/delicias-belen/delicias-belen-cover.webp` |

Mantén `/media/` y `/form/vasos-personalizados/` fuera del sitemap mientras
sean Coming Soon. Ambas llevan `noindex, follow`. Permite el rastreo para
que se lea esa directiva. Para compartirlas, usa el logotipo y
`assets/images/form/vasos-personalizados/vasos-collage.webp`, respectivamente.

### Mantenimiento

Al añadir o retirar una página, actualiza `sitemap.xml`, `llms.txt`, los enlaces
canónicos, las vistas previas sociales y las URL de los datos estructurados.
Los identificadores de Schema.org usan el origen oficial aunque el sitio se
consulte en local. La página de error no pertenece al sitemap.

Después de un despliegue autorizado, verifica el estado HTTP de las rutas
públicas y de una ruta inexistente, las redirecciones, las cabeceras y el
recorte de las vistas previas en redes sociales.

La política de `robots.txt` permite los agentes de búsqueda y de vistas previas
enumerados. Bloquea los de entrenamiento y, por precaución, los no enumerados.
Revisa esta lista antes de incorporar otro buscador. Las reglas son voluntarias
y no sustituyen controles de acceso.
