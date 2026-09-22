#!/usr/bin/env bash

set -e

ZIP_NAME="smescloud-source-review.zip"
STAGE_DIR="smescloud-source-review"

echo "Preparing SMEsCloud source package..."

rm -rf "$STAGE_DIR"
rm -f "$ZIP_NAME"

mkdir -p "$STAGE_DIR"

DIRS=(
  "app"
  "components"
  "config"
  "data"
  "lib"
  "public"
)

FILES=(
  "package.json"
  "package-lock.json"
  "next.config.mjs"
  "tsconfig.json"
  "tailwind.config.ts"
  "postcss.config.js"
  "eslint.config.cjs"
  "next-env.d.ts"
  "README.md"
  ".env.example"
)

for dir in "${DIRS[@]}"; do
  if [ -d "$dir" ]; then
    echo "Adding directory: $dir"
    cp -R "$dir" "$STAGE_DIR/"
  fi
done

for file in "${FILES[@]}"; do
  if [ -f "$file" ]; then
    echo "Adding file: $file"
    cp "$file" "$STAGE_DIR/"
  fi
done

echo
echo "Creating ZIP..."

powershell.exe -NoProfile -Command \
  "Compress-Archive -Path '$STAGE_DIR/*' -DestinationPath '$ZIP_NAME' -Force"

rm -rf "$STAGE_DIR"

echo
echo "Created successfully:"
ls -lh "$ZIP_NAME"
