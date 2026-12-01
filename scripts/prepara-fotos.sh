#!/bin/bash
# =========================================================
# Prepara fotos per a la Galeria de la web.
#
# Ús (des de la carpeta del projecte):
#   scripts/prepara-fotos.sh ~/Desktop/fotos-galeria
#
# Per a cada foto de la carpeta (JPG, PNG o HEIC de l'iPhone):
#   - la gira bé si el mòbil la va guardar de costat,
#   - la redueix a 1600 px pel costat llarg i la comprimeix,
#   - li treu les metadades (GPS, model del mòbil, data),
#   - en fa una miniatura de 600 px per a la graella.
# Les deixa a public/imatges/galeria/ i public/imatges/galeria/mini/
# amb un nom net (minúscules, sense espais ni accents).
# Les fotos originals no es toquen.
#
# Al final mostra les línies per copiar a src/data/galeria.js,
# on només caldrà posar la categoria i una descripció de cada foto.
# Només funciona al Mac (fa servir sips, que ja ve instal·lat).
# =========================================================

set -euo pipefail

ORIGEN="${1:-}"
if [ -z "$ORIGEN" ] || [ ! -d "$ORIGEN" ]; then
  echo "Ús: scripts/prepara-fotos.sh <carpeta amb les fotos originals>"
  exit 1
fi

PROJECTE="$(cd "$(dirname "$0")/.." && pwd)"
DESTI="$PROJECTE/public/imatges/galeria"
SRGB="/System/Library/ColorSync/Profiles/sRGB Profile.icc"
mkdir -p "$DESTI/mini"

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

LINIES=""
COMPTADOR=0

for FOTO in "$ORIGEN"/*; do
  [ -f "$FOTO" ] || continue

  EXT="$(echo "${FOTO##*.}" | tr '[:upper:]' '[:lower:]')"
  case "$EXT" in
    jpg|jpeg|png|heic) ;;
    *) echo "  (saltada, no és una foto) $(basename "$FOTO")"; continue ;;
  esac

  # Nom net: "Correfoc Sant Joan 2025.HEIC" → "correfoc-sant-joan-2025"
  # (iconv acaba amb error quan treu accents; no ha d'aturar l'script)
  NOM="$(basename "${FOTO%.*}" \
    | { iconv -f UTF-8 -t ASCII//TRANSLIT 2>/dev/null || true; } \
    | tr '[:upper:]' '[:lower:]' \
    | tr -cs 'a-z0-9' '-' \
    | sed 's/^-//; s/-$//')"
  [ -n "$NOM" ] || NOM="foto-$COMPTADOR"

  if [ -e "$DESTI/$NOM.jpg" ]; then
    echo "  (saltada, ja existeix) $NOM.jpg"
    continue
  fi

  # Passar per BMP elimina totes les metadades (GPS inclòs);
  # sips ja aplica el gir que indica la foto.
  sips --matchTo "$SRGB" -s format bmp "$FOTO" --out "$TMP/foto.bmp" >/dev/null

  # Només es redueix: una foto més petita que la mida màxima es queda com està
  redueix() {
    local MAXIM="$1" FITXER="$2" AMPLE ALT
    AMPLE=$(sips -g pixelWidth "$FITXER" | awk '/pixelWidth/ {print $2}')
    ALT=$(sips -g pixelHeight "$FITXER" | awk '/pixelHeight/ {print $2}')
    if [ "$AMPLE" -gt "$MAXIM" ] || [ "$ALT" -gt "$MAXIM" ]; then
      sips -Z "$MAXIM" "$FITXER" >/dev/null
    fi
  }

  cp "$TMP/foto.bmp" "$TMP/gran.bmp"
  redueix 1600 "$TMP/gran.bmp"
  sips -s format jpeg -s formatOptions 70 "$TMP/gran.bmp" --out "$DESTI/$NOM.jpg" >/dev/null

  cp "$TMP/foto.bmp" "$TMP/mini.bmp"
  redueix 600 "$TMP/mini.bmp"
  sips -s format jpeg -s formatOptions 65 "$TMP/mini.bmp" --out "$DESTI/mini/$NOM.jpg" >/dev/null

  MIDA_KB=$(( $(stat -f%z "$DESTI/$NOM.jpg") / 1024 ))
  echo "  ✓ $NOM.jpg (${MIDA_KB} KB)"

  LINIES="${LINIES}  { fitxer: \"$NOM.jpg\", categoria: \"\", descripcio: \"\" },"$'\n'
  COMPTADOR=$((COMPTADOR + 1))
done

echo ""
echo "Fotos preparades: $COMPTADOR"

if [ "$COMPTADOR" -gt 0 ]; then
  echo ""
  echo "Copia aquestes línies a la llista FOTOS de src/data/galeria.js"
  echo "i omple la categoria i la descripció de cada una:"
  echo ""
  printf "%s" "$LINIES"
fi
