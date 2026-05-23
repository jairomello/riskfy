# Security Checklist

Run this checklist before commits that touch authentication, database queries,
API endpoints, or user-facing forms. Items marked ★ are critical — a failed
check must block the commit.

---

## 1. Secret Hygiene ★

- [ ] **Zero hardcoded secrets**: scan the diff for API keys, raw passwords,
      tokens, or database connection strings. The only hardcoded credential
      permitted is the `admin/admin` login (documented as prototype limitation
      in `README.md`).
- [ ] **Environment hygiene**: `.env` is listed in `.gitignore` and absent from
      the staged diff. No `.env` files committed to the repository.

---

## 2. Data Protection

- [ ] **Error body safety**: API error responses return a user-visible message
      only — no stack traces, SQL error text, or internal identifiers.
- [ ] **No PII in logs**: `console.log` and `console.error` calls do not emit
      user-entered data such as risk descriptions, project codes, or manager
      emails.
- [ ] **Database file exclusion**: `riskfy.db`, `*.db-shm`, `*.db-wal` are
      listed in `.gitignore` and absent from the staged diff.

---

## 3. API Security ★

- [ ] **Parameterized queries**: all SQL statements in `src/api/*.ts` use
      `?` placeholders — never string interpolation or template literals for
      user-supplied values.
- [ ] **Input validation**: every POST/PUT endpoint validates required fields
      before executing database operations. Missing fields return HTTP 400
      with a descriptive error.
- [ ] **Unique constraint handling**: INSERT/UPDATE operations that may trigger
      UNIQUE violations are wrapped in try/catch with user-friendly error
      messages (not raw SQLite errors).

---

## 4. Authentication

- [ ] **No auth regression**: the `AuthGuard` component wraps all protected
      routes. New routes under `/` (not `/login`) must use `<AuthGuard>`.
- [ ] **localStorage safety**: the `riskfy_auth` flag is a boolean string
      (`"true"` / removed). No sensitive data is stored in localStorage beyond
      this flag and user preferences (theme, locale, sidebar state).

---

## 5. Build and Repository Hygiene

- [ ] **`.gitignore` coverage**: the following are absent from the staged diff
      and present in `.gitignore`: `node_modules/`, `dist/`, `riskfy.db`,
      `riskfy.db-shm`, `riskfy.db-wal`, `.env`, `*.log`.
- [ ] **No binary blobs**: images, fonts, and other static assets have a
      documented source and are intentionally included — not accidentally staged.
- [ ] **Dependency review**: new packages are evaluated for necessity and
      license compatibility. No GPL or AGPL dependencies.
- [ ] **CSS rebuild**: `dist-styles.css` is up to date — run `bun run build:css`
      before committing frontend changes.

---

## 6. Input Validation (Frontend)

- [ ] **Form validation**: required fields (name, description, probability,
      impact, project) are validated client-side before API submission in
      `RiskDetailPage` and `RiscosPadraoDetailPage`.
- [ ] **XSS surface**: user-entered text (risk names, descriptions, manager
      names, etc.) is rendered via React JSX, not `dangerouslySetInnerHTML`.
      React's default escaping handles XSS for text content.
- [ ] **Confirm dialogs**: destructive actions (delete risk, delete standard
      risk, delete domain record) require `window.confirm` before execution.
