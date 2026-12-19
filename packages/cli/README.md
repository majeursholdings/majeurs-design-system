# majeurs-ds

Install components from the Majeurs Design System, one at a time. Three independent systems: `majeurs` (customer site), `mande` (customer platform) and `internal` (internal tool). Components are copied into your project as plain React + CSS source you own.

```bash
npx majeurs-ds list                      # systems
npx majeurs-ds list mande                # components in a system
npx majeurs-ds init mande                # tokens + favicons for one system
npx majeurs-ds add mande Sheet Button    # components plus what they depend on
npx majeurs-ds add mande --all
```

Options: `--dir <path>` (install root, default `src/design-system`), `--overwrite`, `--registry <url|path>` (default `https://docs.majeursholdings.com/r`, or set `MAJEURS_DS_REGISTRY`).

Animated components need `npm install framer-motion`; the CLI tells you when. Zero runtime dependencies.

**Fonts are not included.** Helvetica Neue, Helvetica Now and Nordique Pro are commercially licensed, so the registry does not host them. `init` prints the file names to add from your own licence and installs a `tokens/<system>-fonts.css` that loads them; until then everything falls back to Helvetica/Arial.

Docs: https://docs.majeursholdings.com · Source: https://github.com/majeursholdings/majeurs-design-system · MIT
