#!/bin/sh
# Merakit kode ringkas dari sumber yang mudah dibaca.
# Sumber: assets/js/app.js dan assets/css/app.css. Hasil: assets/app.js dan assets/app.css.
set -e
cd "$(dirname "$0")"
npx --yes esbuild@0.28.2 assets/js/app.js --minify --target=es2020 --outfile=assets/app.js --log-level=warning
npx --yes esbuild@0.28.2 --loader=css --minify < assets/css/app.css > assets/app.css
