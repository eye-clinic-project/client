# RetinaCare — client

Next.js 16.5 (App Router) front end for RetinaCare.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck && npm run lint
```

## Layout

```
src/
  app/          routes (App Router)
  components/   ui/ (shadcn), common/, form/, page/, layout/, providers/, <feature>/
  contexts/     React Context state (ui, chat)
  services/     query & mutation hooks, one file per backend module
  hooks/        reusable client hooks
  lib/          api/ (fetch), query/ (cache), socket/, auth/, i18n/, helpers
  i18n/         next-intl request config + messages/{en,ar}
  validation/   Zod schemas
  types/        API contract
scripts/        development scripts
docs/           architecture & maintenance guides — start at docs/README.md
public/         static files, FCM service worker
```

Every folder under `src/` has a `README.md` that lists its files. After adding, renaming or
removing files, run `npm run docs:folders` to update the lists.

Add shadcn components with `npx shadcn@latest add <name>` (they land in `src/components/ui`).
