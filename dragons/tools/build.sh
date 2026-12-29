#!/bin/sh
# בונה את app.js מתוך src. דורש: npm i three@0.188.0 esbuild (בתיקייה כלשהי, וה-NODE_PATH מצביע אליה)
cd "$(dirname "$0")/.." && esbuild src/main.js --bundle --minify --format=esm --target=es2022 --outfile=app.js
