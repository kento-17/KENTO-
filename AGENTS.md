# KENTO®

Estas instrucciones se aplican a todo el repositorio.

## Flujo de trabajo

- Comunícate en español. Inspecciona los archivos relevantes y el estado de Git antes de editar.
- Solicita autorización antes de modificar archivos si aún no se ha concedido para esa tarea. Respeta los cambios locales de otras personas.
- No hagas commits, push ni despliegues sin autorización explícita. No uses force push.
- Mantén el alcance solicitado y evita dependencias innecesarias. Informa de conflictos, cambios inesperados y pruebas que no hayas podido realizar.

## Arquitectura e identidad

- Conserva el sitio estático multipágina en HTML, CSS y JavaScript puro. Cada ruta tiene su propio index.html. Los estilos y comportamientos comunes residen en style.css y script.js.
- Mantén la navegación entre portada, divisiones, categorías y proyectos. Las rutas internas de directorio terminan en barra. Respeta las mayúsculas de los recursos en assets/.
- Usa KENTO® para la marca y KENTO FORM, KENTO STUDIO y KENTO MEDIA para sus divisiones. Conserva el logotipo, la paleta oscura, Syne, Outfit y la estética minimalista.
- Preserva WHITE IGNITION, los fondos animados y la preferencia de movimiento reducido. No alteres el diseño, las imágenes o las funciones fuera del alcance autorizado.
- El contenido y los enlaces deben funcionar sin JavaScript. Conserva la navegación por teclado, el foco visible, los textos alternativos y los enlaces directos a las muestras.

## Contenido y publicación

- Conserva los avisos de muestras digitales, las aclaraciones de mockups y las páginas Coming Soon. No inventes datos comerciales, direcciones, disponibilidad, precios ni reseñas.
- Usa exclusivamente https://guns.lol/kento17 y arase.kento17@gmail.com como contactos generales. No confundas los datos de un proyecto externo con los de KENTO®.
- Actualiza los metadatos, JSON-LD y llms.txt al modificar el contenido público. Usa únicamente el dominio que confirme el propietario. Consulta el README para los pasos de publicación.
- Las páginas Coming Soon deben poder rastrearse para leer noindex y deben quedar fuera del sitemap. No habilites rastreadores de entrenamiento de IA sin consultar al propietario.

## Recursos gráficos

Prioriza la calidad visual y conserva las proporciones originales. Los pesos son orientativos.

| Recurso | Formato | Peso objetivo |
| --- | --- | --- |
| Mockups individuales | WebP | 100–200 KB |
| Collages | WebP | 150–300 KB |
| Banners | WebP | 200–400 KB |
| Logotipos | PNG transparente | Menos de 150 KB |

En Camisetas, añade las fichas a la sección correspondiente. Para una colección nueva, usa una sección con `data-collection` y su nombre de filtro. El orden del HTML determina la prioridad y los filtros se generan automáticamente.

## Verificación

- Verifica enlaces, imágenes, jerarquía de títulos y JSON-LD en las páginas afectadas. Comprueba escritorio y móvil, funcionamiento con y sin JavaScript y movimiento reducido cuando corresponda.
- Revisa git diff, git diff --check y git status. Resume los cambios, las pruebas y los puntos pendientes sin publicar por iniciativa propia.
