# XAPH Training Manual

Public Docusaurus site for the XAPH training manual.

The site is generated from the local source documents in:

`/Users/kael/Obsidian/kalib/Projects/NYD/XAPH`

## Local Commands

```bash
npm install
npm run sync:docs
npm run start
npm run build
npm run build:sync
```

Use `npm run build:sync` locally when you want to refresh the public docs from the Obsidian source before building.

Vercel uses `npm run build`, which builds from the synced `docs/` folder inside this project. Vercel cannot read the local Obsidian vault path during remote builds.

## Vercel Settings

- Framework Preset: Other
- Build Command: `npm run build`
- Output Directory: `build`
- Install Command: `npm install`
- Node.js: 20 or newer

The production URL in `docusaurus.config.ts` is set to:

`https://xaph-training-manual.vercel.app`

Update it if the final Vercel project uses a different domain.
