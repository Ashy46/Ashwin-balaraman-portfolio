# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

This project uses **pnpm** (see `pnpm-lock.yaml`).

- `pnpm dev` — run the dev server (http://localhost:3000)
- `pnpm build` — production build (also validates types; `next build` fails on TS/ESLint errors)
- `pnpm start` — serve the production build
- `pnpm lint` — ESLint via `next lint`

There is no test suite. Type-checking happens through `pnpm build` (`tsc --noEmit` is also available since `noEmit` is set in `tsconfig.json`).

## Architecture

A single-page personal portfolio + MDX blog built on **Next.js 14 App Router** with React Server Components, TypeScript, TailwindCSS, and shadcn/ui.

### Content is data-driven, not hardcoded in pages
The entire homepage (`src/app/page.tsx`) renders by mapping over one exported object: **`DATA` in `src/data/resume.tsx`**. To change the name, bio, skills, work experience, education, projects, contact links, or navbar, edit `DATA` — do not edit the JSX in `page.tsx`. `DATA` is also the source of site metadata in `src/app/layout.tsx` (title template, OpenGraph, etc.).

Note: `DATA` currently contains template placeholder values left over from the original boilerplate (e.g. `initials: "DV"`, `url: "https://dillion.io"`). `DATA.url` is used as `metadataBase` and to build canonical/OG URLs, so it matters for SEO/sharing.

### Blog pipeline
Posts are `.mdx` files in `content/`. `src/data/blog.ts` reads them with `gray-matter` (frontmatter → `{ title, publishedAt, summary, image? }`) and converts markdown to HTML via a **unified/remark/rehype** pipeline (`remark-gfm` + `rehype-pretty-code` with Shiki `min-light`/`min-dark` themes). The rendered HTML string is injected with `dangerouslySetInnerHTML` in `src/app/blog/[slug]/page.tsx`. Blog routes are statically generated via `generateStaticParams` from the post slugs (filenames). Adding a post = dropping a new `.mdx` file in `content/` with the required frontmatter fields.

### Components
- `src/components/ui/` — shadcn/ui primitives ("new-york" style, `neutral` base, configured in `components.json`). Add new ones with the shadcn CLI.
- `src/components/magicui/` — animation components (`blur-fade`, `blur-fade-text`, `dock`) built on Framer Motion; used to stagger-reveal homepage sections via a shared `BLUR_FADE_DELAY` cadence.
- `src/components/` (top level) — composed app components: `navbar` (floating dock from `DATA.navbar`/social links), `resume-card`, `project-card`, `hackathon-card`, `mode-toggle`, `theme-provider`.

### Conventions
- Import alias `@/*` → `src/*` (set in `tsconfig.json`).
- Theme: `next-themes` with `attribute="class"`, default light; dark styles use Tailwind `dark:` and `prose-invert`.
- `cn()` in `src/lib/utils.ts` (clsx + tailwind-merge) is the standard class-merging helper.
- Layout constrains content to `max-w-2xl` centered; the navbar is rendered once globally in `layout.tsx`.
