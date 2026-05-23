## Context

O Riskfy é um sistema novo, sem código pré-existente. O PRD define uma stack Bun + React + SQLite para gerenciamento de riscos baseado no PMI. A aplicação é single-user, desktop-first, com tema Slate (dark/light). O banco SQLite é local e embutido, servido via `Bun.serve` na mesma aplicação. Não há infraestrutura externa, CI/CD, ou serviços de terceiros neste estágio.

## Goals / Non-Goals

**Goals:**
- SPA React funcional com todas as telas do PRD (Login, Cockpit, Detalhes de Risco)
- API REST interna via `Bun.serve` com CRUD completo para todas as entidades
- SQLite com schema completo, integridade referencial e dados seed iniciais
- Navegação hierárquica em cascata reativa (Unidade → Área → Divisão → Projeto)
- Matriz 5x5 interativa com filtragem por quadrante
- Formulário PMI-compliant com todas as estratégias de tratamento (ameaças e oportunidades)
- Tema dark/light com paleta Tailwind Slate + Indigo/Rose/Amber
- Desktop-first, sem scroll lateral, otimizado para telas ≥ 1280px

**Non-Goals:**
- Autenticação real (JWT, OAuth, multi-usuário)
- Deploy em produção ou infraestrutura cloud
- Suporte mobile/responsivo
- Relatórios exportáveis (PDF, Excel) nesta fase
- Integração com sistemas externos (ERP, Jira, etc.)
- Testes automatizados end-to-end

## Decisions

### 1. Monorepo single-app com Bun como runtime e bundler
**Decisão**: Usar Bun como runtime, bundler e servidor HTTP na mesma aplicação. Frontend React servido pelo próprio `Bun.serve`.
**Alternativas consideradas**: Vite + Node backend separado, Next.js com API routes.
**Rationale**: O PRD exige simplicidade e single-file deployment. Bun unifica tudo em um processo, eliminando necessidade de proxy ou CORS. Menor complexidade de setup.

### 2. SQLite via `bun:sqlite` nativo
**Decisão**: Usar o módulo nativo `bun:sqlite` para acesso ao banco.
**Alternativas consideradas**: better-sqlite3, Prisma com SQLite.
**Rationale**: `bun:sqlite` é zero-dependency, performático e integrado ao runtime. Prisma adicionaria complexidade desnecessária para um schema estável e single-user.

### 3. React com Context API para estado global
**Decisão**: Context API nativa do React para gerenciar estado de escopo hierárquico e autenticação. Sem Redux/Zustand.
**Alternativas consideradas**: Redux Toolkit, Zustand, Jotai.
**Rationale**: O estado global é limitado a 2-3 contextos (auth, escopo hierárquico, tema). Context API é suficiente e não adiciona dependências.

### 4. Tailwind CSS com tema Slate customizado
**Decisão**: Tailwind CSS como utility-first framework, com configuração customizada para tokens de cor Slate/Indigo/Rose/Amber.
**Alternativas consideradas**: CSS Modules, Styled Components, shadcn/ui.
**Rationale**: O PRD define explicitamente classes Tailwind. Utility-first acelera desenvolvimento de UIs densas e mantém consistência visual.

### 5. API REST com rotas por recurso
**Decisão**: Endpoints RESTful organizados por recurso (`/api/unidades`, `/api/riscos`, etc.) com métodos HTTP padrão.
**Alternativas consideradas**: GraphQL, tRPC.
**Rationale**: REST é simples, bem documentado e suficiente para o volume de endpoints. tRPC adicionaria type-safety mas complexidade de setup desnecessária.

### 6. Estrutura de diretórios por feature
**Decisão**: Organização por domínio/feature (`src/features/risks/`, `src/features/projects/`, etc.) com componentes compartilhados em `src/shared/`.
**Alternativas consideradas**: Organização por tipo (components/, pages/, services/).
**Rationale**: Feature-based scaling é mais sustentável conforme o sistema cresce e mantém coesão de domínio.

### 7. Login simplificado com constantes hardcoded
**Decisão**: Validação `user === 'admin' && password === 'admin'` com flag no localStorage.
**Alternativas consideradas**: JWT mínimo, sessão em cookie.
**Rationale**: O PRD exige explicitamente esta abordagem. Adequado para protótipo funcional single-user.

## Risks / Trade-offs

- **[Single-user SQLite]** → O banco não suporta concorrência. Mitigação: aceitável para o escopo atual; migração para PostgreSQL será necessária se multi-user for requerido.
- **[Auth hardcoded]** → Credenciais expostas no código-fonte. Mitigação: documentado como limitação de protótipo; não usar em produção.
- **[Sem testes automatizados]** → Risco de regressão. Mitigação: validar manualmente os critérios de aceitação dos épicos; adicionar testes em fase posterior.
- **[Bun como única plataforma]** → Lock-in ao runtime Bun. Mitigação: APIs usadas são padrão Web/Node na maioria; `bun:sqlite` é o único módulo não-portável.
- **[Schema rígido com CHECK constraints]** → Alterações de enum exigem migração de banco. Mitigação: usar tabela de lookups em vez de CHECK se enums mudarem frequentemente.
