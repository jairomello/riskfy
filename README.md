# Riskfy — PMI Risk Management

Riskfy is a desktop-first, single-user SPA for managing project risks following
PMI (Project Management Institute) standards. Built with **Bun**, **React 18**,
**SQLite**, and **Tailwind CSS** — zero external dependencies beyond React and
React Router.

## Features

- **PMI-compliant risk forms** — probability, impact, priority calculation,
  treatment strategies (mitigate, avoid, transfer, accept, exploit, share,
  enhance), financial fields, triggers, and deadlines
- **Cockpit dashboard** — cascading scope filters (Unit → Area → Division →
  Project), paginated risk table, 5×5 probability/impact matrix, and trend chart
- **Standard risks** — reusable risk templates that auto-fill the risk form
- **Domain CRUDs** — manage business units, areas, divisions, managers, projects,
  and classification domains (situations, categories, scopes, sources, strategies)
- **Three languages** — Português, English, Español with persistent preference
- **Dark/light theme** — toggle with localStorage persistence
- **Single-file deployment** — the entire app (API + SPA + database) runs in a
  single Bun process

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | [Bun](https://bun.sh) |
| Frontend | React 18, React Router 6 |
| Styling | Tailwind CSS 3 |
| Database | SQLite via `bun:sqlite` |
| Language | TypeScript |
| i18n | Custom Context API (zero-dependency) |

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) ≥ 1.1

### Install & Run

```bash
# Install dependencies
bun install

# Start development server (hot reload)
bun run dev
```

Open [http://localhost:3456](http://localhost:3456) and sign in with:

| Username | Password |
|----------|----------|
| `admin`  | `admin`  |

### Build for Production

```bash
bun run build
bun run start
```

## Project Structure

```
src/
├── server.tsx                  # Bun HTTP server (port 3456)
├── api/                        # REST endpoint handlers
│   ├── router.ts               # Route dispatcher
│   ├── riscos.ts               # Risks CRUD
│   ├── projetos.ts             # Projects CRUD
│   └── ...                     # One file per resource
├── db/                         # SQLite layer
│   ├── index.ts                # Singleton init + auto-migrate
│   ├── migrate.ts              # Schema DDL
│   └── seed.ts                 # Initial seed data
├── frontend/                   # SPA entry
│   ├── index.html
│   ├── App.tsx                 # React Router
│   ├── main.tsx                # React DOM render
│   └── styles.css              # Tailwind source
├── features/                   # Feature-based components
│   ├── auth/                   # Login, AuthGuard
│   ├── cockpit/                # ScopeHeader, RiskTable, RiskMatrix, TrendChart
│   ├── risk-detail/            # RiskDetailPage (CRUD form)
│   └── cadastros/              # Domain CRUD pages
├── shared/                     # Shared components & contexts
│   ├── components/             # AppLayout, Sidebar
│   └── contexts/               # Auth, Theme, Locale, Scope
└── i18n/                       # Translation files (pt, en, es)
```

## License

Business Source License 1.1 — see [LICENSE](LICENSE) for details.

[Change Date: 2032-04-26]