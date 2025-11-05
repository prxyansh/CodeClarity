#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR=$(cd "$(dirname "$0")" && pwd)
DOCS_DIR="$ROOT_DIR/docs"
INPUT_MD="$DOCS_DIR/SRS.md"
OUTPUT_PDF="$DOCS_DIR/SRS.pdf"

echo "Generating PDF using Pandoc + Tectonic…"

pandoc \
	"$INPUT_MD" \
	--from=markdown+link_attributes+tex_math_dollars+escaped_line_breaks+raw_tex+auto_identifiers \
	--pdf-engine=tectonic \
	--metadata-file="$DOCS_DIR/pandoc-metadata.yaml" \
	--wrap=none \
	--toc --toc-depth=2 \
	-V colorlinks=true \
	-V linkcolor=RoyalBlue \
	--resource-path="$ROOT_DIR:$DOCS_DIR:$DOCS_DIR/screenshots:$DOCS_DIR/diagrams/img" \
	--output "$OUTPUT_PDF"

echo "✅ PDF created at: $OUTPUT_PDF"
