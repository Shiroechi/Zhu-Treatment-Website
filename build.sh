#!/bin/sh
# Membuat ulang file .min.css dan .min.js yang dipakai website.
# Butuh Node.js: https://nodejs.org
set -e
cd "$(dirname "$0")"

npx --yes esbuild@0.28.2 style.css menu.js home.js katalog.js \
  --minify --charset=utf8 --target=chrome87,firefox78,safari14 \
  --outdir=. --out-extension:.css=.min.css --out-extension:.js=.min.js
