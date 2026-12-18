# Source Design System

## Working agreement

- Work in this independent library. Keep page content, routes and application data in consumer repositories.
- Use Node.js 24.18.0 and Bun 1.4.5 as pinned in `mise.toml`. Install with `bun ci`. Commit dependency changes together with `bun.lock`. Keep npm for inspecting and testing package archives.
- Use strict TypeScript and named exports from `src/index.ts`. Preserve ESM compatibility and use .js extensions in relative TypeScript imports so the emitted declarations work with NodeNext.
- Keep React and React DOM external peer dependencies. Components should render on the server by default. Avoid dependencies on Next.js and Tailwind.
- Keep native HTML semantics, keyboard focus, accessible names and responsive layout. Buttons perform actions and anchors navigate.
- Refer to [Source Design System](https://www.figma.com/design/3B77oYpL82MiMqFuf3AsrX/Source-Design-System) for the visual contract. Transfer changes deliberately. Keep raw design values in `src/tokens/`, theme roles in `src/themes/`, and component rules in `src/components.css`.
- Preserve the existing `/styles.css` entry and public CSS subpaths. Validate both light and dark modes. Keep CSS usable without importing the React module.

## Verification

Run `bun run check` and `npm pack --dry-run --ignore-scripts`. The check runs ESLint, Prettier, TypeScript, Vitest, the package build, SSR and CSS tests, and the static Storybook build. Use `bun run test:unit` for interactions and `bun run test:ssr` for the built package. Verify affected stories visually for UI changes. Extend the SSR and public CSS tests for API changes. Update README examples alongside exports or commands.

Do not commit generated output, credentials or local environment files. Publishing a package, creating a release, and pushing changes require explicit authorization.
