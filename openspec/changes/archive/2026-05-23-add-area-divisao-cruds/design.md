## Context

O change `add-domain-cruds` implementou páginas de CRUD para 9 domínios, mas Áreas (`tb_areas`) e Divisões (`tb_divisoes`) ficaram de fora. Ambas as tabelas já existem no banco SQLite, possuem APIs REST (GET/POST/DELETE) e são usadas nos filtros de escopo (ScopeHeader) e no cadastro de projetos (ProjetosPage). Falta apenas adicionar o endpoint PUT (para edição inline) e criar as páginas de CRUD seguindo o padrão `DomainCrudPage`.

## Goals / Non-Goals

**Goals:**
- Adicionar endpoint PUT em `/api/areas/:id` e `/api/divisoes/:id`
- Criar `AreasPage` e `DivisoesPage` usando o `DomainCrudPage` existente
- Adicionar links "Áreas" e "Divisões" na sidebar, na seção "Cadastros"
- Registrar rotas `/cadastros/areas` e `/cadastros/divisoes` no React Router

**Non-Goals:**
- Nenhuma mudança no schema do banco ou seeds (tabelas já existem)

## Decisions

### 1. Seguir exatamente o padrão do DomainCrudPage
**Decisão**: Usar `DomainCrudPage` com campo único `nome` e `nameKey` correspondente à coluna (`nome_area`, `nome_divisao`), idêntico ao feito para Unidades.
**Rationale**: Zero duplicação de código. Consistência visual e comportamental com as demais páginas de cadastro.

### 2. Adicionar PUT nas APIs existentes
**Decisão**: Adicionar handler PUT em `areas.ts` e `divisoes.ts` seguindo o mesmo padrão já aplicado em `gerentes.ts` e `projetos.ts`.
**Rationale**: O DomainCrudPage envia PUT ao editar. Sem PUT, a edição falharia.

## Risks / Trade-offs

- **[Nenhum risco significativo]** → Mudança puramente incremental, padrão já validado nas outras 9 páginas.
