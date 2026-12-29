# 10. Rendering & Caching

How a page reaches the screen with Next.js 16.5, and what is kept where.

## 10.1 One page load

1. The browser gets the **static shell** straight away: `<html>`, fonts, theme and the
   logo (`AppSplash`). It is built once and is the same for everyone.
2. The parts that need the request **stream in** behind `<Suspense>`: session, language,
   role check, then the page.
3. The page's view loads its data from the backend in the browser (doc 3).

In the `next build` output, `◐` marks a page that works this way.

## 10.2 Settings in `next.config.ts`

| Option | Effect |
|--------|--------|
| `cacheComponents` | Static shell + streaming, and the `"use cache"` directive |
| `partialPrefetching` | Links prefetch one reusable shell per route |
| `reactCompiler` | Memoizes components, so new code rarely needs `useMemo` / `useCallback` |
| `typedRoutes` | A link to a route that does not exist is a type error |

## 10.3 What is cached

| What | Where | How | Lifetime |
|------|-------|-----|----------|
| Page shells | Server | Prerendered by `next build` | Until the next deploy |
| Sign-in side panel | Server, one per language | `"use cache"` + `cacheLife("max")` in `AuthPanel` | Until the next deploy |
| Session | That user's browser only | `"use cache: private"` in `getSession()` | Up to 5 minutes, or until reload |
| Patients, analyses, reports… | That user's browser only | `lib/query` (doc 3) | Until a change invalidates its tags |

**Medical data is never put in the Next.js server cache.** It is different for every user
and needs their access token. Cache keys are also stored as plain text, so never pass
tokens, emails or patient details to a `"use cache"` function.

Use `"use cache"` only for output that is the same for everyone. It can't read cookies:
read them outside and pass the value in, as `(auth)/layout.tsx` does with the language.

## 10.4 Pages stay alive after you leave them

Next.js keeps the last few pages mounted but hidden, so lists keep their filters and
tabs. Forms and dialogs must not do that: a new analysis must never open with the
previous patient.

- Page with a form or dialog, or one that starts from the URL → wrap it in
  `<FreshOnVisit>` (`components/page/`). The browser's back button still restores it.
- Ids can appear twice in the document → use `useId()` and refs, not fixed ids with
  `document.getElementById`.
- Leaving an account → do a full page load, so nothing stays in memory. `useSignOut()`
  and the sign-in form already do.

## 10.5 Adding a page

- It reads `params` or `searchParams` → add a `loading.tsx` beside it.
- It needs the user → `requireRole()` or `getSession()`, never `auth()` directly.
- It is a doctor page that needs an approved license → add `export const instant = false`.
  `DoctorShell` hides the page until approval, so Next.js can't check it and would warn
  in the browser console. This only turns the check off.

← Back to the [roadmap index](./README.md)
