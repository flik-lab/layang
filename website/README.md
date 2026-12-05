# Layang docs site

The docs at `https://layang.mff.web.id/docs/`. Astro Starlight, with fonts bundled; nothing loads from a CDN.

The site has its own lockfile, outside the app's pnpm workspace:

```bash
pnpm --dir website install --ignore-workspace
pnpm --dir website dev        # http://localhost:4321/docs/
pnpm --dir website build      # website/dist
```

The Pages workflow builds it and publishes `website/dist` as `/docs/`, next to the landing page in `github-pages/` and the example reference in `/reference/`.

## Pages copied from the repository

Most guides and the references are not written here. `scripts/sync-docs.mjs` copies them from the repository's own Markdown before every `dev` and `build`, so one file feeds the repository, the in-app Help and this site:

| Source | Page |
|---|---|
| `CLI_STANDALONE.md`, `WINDOWS_SETUP.md` | Getting started |
| `docs/guides/mock-quickstart.md`, `guide-scenario-mock-*.md`, `docs/WORKSPACE_DOCUMENTATION.md`, `docs/architecture/certificate-settings.md` | Guides |
| `docs/architecture/workspace-format.md`, `docs/FILE_BASED_GRPC_SCENARIOS.md` | Reference |
| `bin/layang.cjs --help` | Reference → CLI commands |
| `CONTRIBUTING.md`, `TESTING.md`, `CHANGELOG.md` | Contributing, Changelog |

Edit the source file, not the copy: the copies are gitignored. To add a page, add it to `PAGES` in the script and to the sidebar in `astro.config.mjs`.

## Architecture diagrams

The diagrams on the Architecture pages come from the model in `../architecture/`. They are built with Farchi into `public/diagrams/architecture.html`, which is committed, because CI cannot run Farchi. After changing `architecture/`:

```bash
FARCHI_BIN=/path/to/farchi pnpm --dir website diagrams
```

The script runs `farchi check` first and stops on any error.
