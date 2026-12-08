#!/usr/bin/env bash
# Descarga datos geográficos (Natural Earth, dominio público) y tipografías (Google Fonts, OFL).
set -e
cd "$(dirname "$0")"
mkdir -p data && cd data
B=https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson
for f in ne_10m_land ne_50m_admin_0_countries; do curl -sSfL -o $f.geojson $B/$f.geojson; done
G=https://raw.githubusercontent.com/google/fonts/main/ofl
curl -sSfL -o Oswald.ttf "$G/oswald/Oswald%5Bwght%5D.ttf"
curl -sSfL -o Cinzel.ttf "$G/cinzel/Cinzel%5Bwght%5D.ttf"
