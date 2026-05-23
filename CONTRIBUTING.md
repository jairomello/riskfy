# Contributing to Riskfy

Riskfy is a PMI-compliant risk management SPA built with Bun, React 18, and SQLite.
Contributions must preserve clarity, simplicity, and the zero-dependency philosophy.

---

## Engineering Standards

### TypeScript

All application code must be written in TypeScript. Use explicit types — avoid `any`
where possible. Interface contracts for shared types go in feature-scoped files.

### Clean Code

- Functions do one thing. Early returns and guard clauses are preferred.
- Names are intention-revealing: `handlePadraoSelect`, not `select` or `handle`.
- Use domain constants for enumerations (e.g., `SITUACOES`, `PROBABILIDADES`).

### Feature-Based Structure

Code is organized by feature domain:

| Directory | Purpose |
|-----------|---------|
| `src/features/cockpit/` | Scope filters, risk table, matrix, trend chart |
| `src/features/risk-detail/` | Full risk CRUD form, links, history |
| `src/features/cadastros/` | Domain CRUD pages |
| `src/features/auth/` | Login, logout, auth guard |
| `src/api/` | REST endpoint handlers (one file per resource) |
| `src/db/` | SQLite initialization, migration, seeds |
| `src/shared/` | Reusable components and contexts |
| `src/i18n/` | Translation files (pt, en, es) |

### API Layer

- Each resource has its own file in `src/api/`.
- Route handlers export a function `(method, path, url, req) => Response | null`.
- Always return JSON via the `json()` helper; errors via `error()`.
- Use `parseBody()` for JSON request bodies.

---

## Spec-Driven Development

Use [OpenSpec](openspec/) for any change that affects product behaviour:

```
/opsx-propose   →   /opsx-apply   →   /opsx-archive
```

Small refactors that do not change observable behaviour may skip a formal spec,
but must state so explicitly.

---

## Commit Conventions

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add risk standard auto-fill in risk form
fix: prevent form reset when opening standard risk detail
docs: update changelog for v1.0.0
```

---

## Pull Request Checklist

- [ ] `bun run dev` starts the server with no errors.
- [ ] `bun run build:css` succeeds.
- [ ] OpenSpec change included for any modified product contract.
- [ ] No hardcoded secrets, PII, or raw errors in user-facing output.