# Changelog

All notable changes to Riskfy are documented in this file.

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
Versioning: [Semantic Versioning](https://semver.org/).

---

## [1.0.0] - 2026-05-22

### Added

- **Project setup**: Bun runtime + React 18 + SQLite via `bun:sqlite`. Zero-dependency SPA served by `Bun.serve`.
- **Authentication**: Login screen with hardcoded `admin/admin` credentials, localStorage session persistence, AuthGuard route protection.
- **Database**: Full SQLite schema with 8 tables (`tb_unidades`, `tb_areas`, `tb_divisoes`, `tb_gerentes`, `tb_projetos`, `tb_riscos`, `tb_risco_padrao`, `tb_risco_vinculos`, `tb_risco_historico`) and initial seed data.
- **REST API**: CRUD endpoints for all entities under `/api/` with JSON responses and proper HTTP status codes.
- **Risk Cockpit**: Main dashboard with cascading scope filters (Unidade → Área → Divisão → Projeto), paginated risk table, 5×5 probability/impact matrix, and risk trend chart.
- **Risk Management**: Full PMI-compliant risk form with probability, impact, priority calculation, 7 treatment strategies, financial fields, deadline with overdue visual indicator.
- **Risk Links**: Attach external identifiers (EAP, Tarefa, Produto) to risks.
- **Risk History**: Automatic change tracking when probability or impact changes.
- **Risk Standards**: Pre-parameterized standard risks as templates; auto-fill risk form when a standard risk is selected.
- **Domain CRUDs**: Manage all domain tables from the sidebar — Unidades, Áreas, Divisões, Gerentes, Projetos, Situações, Análise, Estratégia, Escopo, Fonte, Categoria, Riscos Padrão.
- **Internationalization**: 3 languages (pt-BR, en, es) with language selector in header and localStorage persistence.
- **Dark/Light theme**: Toggle with localStorage persistence.
- **Sidebar navigation**: Collapsible sidebar with Cockpit, Risks, and Registry sections.
- **Responsive layout**: Desktop-first, optimized for ≥1280px width without horizontal scroll.
- **Tailwind CSS**: Utility-first styling with custom Inter font and slate/indigo/rose/amber palette.

[1.0.0]: https://github.com/jairo-mello/riskfy/releases/tag/v1.0.0