#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")/.."

pages=(
  index.html 404.html form/index.html media/index.html
  form/{camisetas,gorras,sudaderas,vasos-personalizados}/index.html
  studio/index.html studio/delicias-belen/index.html
)
public=(
  "${pages[@]}" style.css script.js robots.txt sitemap.xml llms.txt
  3704fb823c514541aeff763b0ee98777.txt
)

# Incluye las variantes de srcset y las imágenes del visor, sin copiar carpetas enteras.
images=$(grep -hoE 'assets/([a-z0-9-]+/)*[a-z0-9-]+\.(png|jpg|webp)' "${pages[@]}" | sort -u)
while IFS= read -r image; do
  public+=("$image")
done <<< "$images"

for file in "${public[@]}"; do
  if [[ ! -f "$file" || -L "$file" ]]; then
    echo "Recurso público ausente o inválido: $file" >&2
    exit 1
  fi
done

# Reconstruye únicamente la salida del proyecto para descartar archivos obsoletos.
rm -rf -- dist
mkdir dist
cp --parents -- "${public[@]}" dist/
