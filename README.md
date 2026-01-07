# Machify Studio — Vite + React + TypeScript Starter

Small, opinionated starter built with Vite, React, TypeScript, Tailwind CSS and shadcn-ui (Radix wrappers).

## Quick overview

- Dev server: Vite + React (uses `@vitejs/plugin-react-swc`).
- Styling: Tailwind CSS; UI primitives are wrapped under `src/components/ui/`.
- Aliases: `@` => `./src` (defined in `vite.config.ts`).

## Prerequisites

- Node.js (16+ recommended) and `npm` installed.

## Setup

Open a terminal in the repository root and run:

```powershell
npm install
```

Then start the dev server:

```powershell
npm run dev
```

The local dev server is configured to bind to `::` on port `8080` (see `vite.config.ts`).

## Useful scripts

- `npm run dev` — start Vite dev server
- `npm run build` — build for production
- `npm run build:dev` — build in development mode
- `npm run preview` — preview the production build
- `npm run lint` — run ESLint across the project

## Project structure (important files)

- `src/` — application source
	- `src/components/` — page components and UI pieces (e.g. `Hero.tsx`, `Navigation.tsx`)
	- `src/components/ui/` — design system wrappers around Radix primitives (e.g. `button.tsx`, `input.tsx`). Prefer reusing these wrappers.
	- `src/pages/` — route-level pages (`Index.tsx`, `NotFound.tsx`)
	- `src/hooks/` — shared hooks (`use-mobile.tsx`, `use-toast.ts`)
	- `src/lib/utils.ts` — small utilities
- `vite.config.ts` — dev server, plugin configuration and `@` alias
- `package.json` — scripts and dependencies
- `tailwind.config.ts` — Tailwind configuration

## Conventions & notes for contributors and agents

- Use the `@` alias in imports: `import { Button } from "@/components/ui/button";`.
- Keep components small and single-purpose; place design primitives in `src/components/ui/`.
- Styling should be done with Tailwind utility classes; avoid adding global CSS where possible.
- File extensions: use `.tsx` for React components and `.ts` for utilities.

## Integrations / Removed integrations

- This project previously included a dev-only plugin `lovable-tagger` (used by a platform called Lovable). That integration has been removed from the codebase. If you plan to reintroduce automated tagging or agent-driven commit workflows, get explicit human approval first.

## Troubleshooting & common tasks

- After removing dependencies or editing `package.json`, run:

```powershell
npm install
```

- To force a clean install (remove `node_modules` and reinstall):

```powershell
rm -Recurse -Force node_modules
npm install
```

- To check the app runs correctly after changes:

```powershell
npm run dev
```

## Where to look first when changing things

- For UI patterns and component API: `src/components/ui/*`
- Entry and routing: `src/main.tsx`, `src/App.tsx`, and `src/pages/Index.tsx`
- Build/dev configuration: `vite.config.ts` and `package.json`

## Contact / next steps

If you'd like, I can:
- regenerate `package-lock.json` by running `npm install` and remove `lovable-tagger` traces from the lockfile,
- scan for any other references to the Lovable platform and remove them,
- or add CI instructions and a simple `npm run test` workflow if you want tests added.

Please tell me which of those you'd like me to do next.
