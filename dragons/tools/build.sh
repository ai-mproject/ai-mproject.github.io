#!/bin/sh
# בונה את app.js מתוך src ומעדכן את מספר הגרסה ב-index.html. דורש: npm i three@0.188.0 esbuild, עם esbuild ב-PATH ו-NODE_PATH אל node_modules
set -e; cd "$(dirname "$0")/.."
esbuild src/main.js --bundle --minify --format=esm --target=es2022 --outfile=app.js --log-level=warning
v=$(cat app.js style.css | sha256sum | cut -c1-8); sed -i -E "s/(app\.js|style\.css)(\?v=[0-9a-f]*)?\"/\1?v=$v\"/" index.html; echo "גרסה $v"
