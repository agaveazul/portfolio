# Repository Guidelines

## Project Structure & Module Organization
- `src/app`: Next.js App Router entry points (`layout.tsx`, `page.tsx`) and global styles (`globals.css`).
- `src/components`: Page sections and reusable UI building blocks (PascalCase files like `Header.tsx`).
- `src/hooks`: Custom React hooks (`useScrollProgress.ts`, `useCountUp.ts`).
- `src/utils`: Shared utilities (for example, `animations.ts`).
- `public/`: Static assets (images, logos, `Richard_Strauss_Resume.pdf`).
- Root configs: `next.config.ts`, `eslint.config.mjs`, `tsconfig.json`, `postcss.config.mjs`.

## Build, Test, and Development Commands
- `npm run dev`: Start the local development server at `http://localhost:3000`.
- `npm run build`: Create a production build.
- `npm run start`: Serve the production build locally.
- `npm run lint`: Run ESLint with the Next.js ruleset.

## Coding Style & Naming Conventions
- TypeScript + React with the Next.js App Router.
- Match existing formatting: 2-space indentation, semicolons, double quotes.
- Components: PascalCase filenames and exports in `src/components`.
- Hooks: `useSomething` naming in `src/hooks`.
- Prefer the `@/` path alias for imports (for example `@/components/Hero`).
- Styling uses Tailwind CSS v4 with CSS variables in `src/app/globals.css`.

## Testing Guidelines
- No automated test runner is configured yet.
- Use `npm run lint` as the baseline quality check.
- If adding tests, document the framework, add scripts to `package.json`, and place tests near the source (for example `src/__tests__` or `*.test.tsx`).

## Commit & Pull Request Guidelines
- Commit history favors short, lowercase summaries (for example `content update`); keep messages concise and action-oriented.
- PRs should explain what changed and why.
- Include screenshots or short clips for UI/animation changes.
- Call out new dependencies or config changes explicitly.
