#!/usr/bin/env bash
# Installs every component of every system into a scratch app with the CLI, then typechecks the result.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
node "$ROOT/scripts/build-registry.mjs" >/dev/null
T="$(mktemp -d)"; mkdir -p "$T/src"; cd "$T"
ln -s "$ROOT/node_modules" node_modules
cat > tsconfig.json <<JSON
{ "extends": "$ROOT/tsconfig.base.json", "compilerOptions": {"typeRoots":["$ROOT/node_modules/@types"]}, "include": ["src/**/*", "css.d.ts"] }
JSON
echo 'declare module "*.css";' > css.d.ts
for s in majeurs mande internal; do
  node "$ROOT/packages/cli/bin/majeurs-ds.mjs" --registry "$ROOT/apps/docs/public/r" init $s >/dev/null
  node "$ROOT/packages/cli/bin/majeurs-ds.mjs" --registry "$ROOT/apps/docs/public/r" add $s --all >/dev/null
  echo "$s installed: $(find src/design-system/$s/components -name '*.tsx' | wc -l) tsx files"
done
"$ROOT/node_modules/.bin/tsc" -p tsconfig.json && echo "TYPECHECK OK (installed copies)"
# each system alone must not reference another system
grep -rEl "design-system/(majeurs|mande|internal)" src/design-system | head -3 || true
rm -rf "$T"
