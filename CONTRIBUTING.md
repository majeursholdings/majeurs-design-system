# Contributing

```bash
npm install
npm run dev          # docs site at http://localhost:3000
npm run typecheck
npm run build:public # same build Vercel runs, includes the no-fonts check
npx playwright install chromium && PUBLIC_BUILD=1 npx playwright test
```

Rules: each system stays self-contained (own prefix, no cross-system imports or mentions), components live in `packages/<system>/src/components/<Name>/{<Name>.tsx,<Name>.css,meta.json}`, and no font files are ever committed.
