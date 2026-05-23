## Context

`RiscosPadraoPage.tsx` tem ~230 linhas com lista lateral (w-64) e formulário à direita (flex-1). O formulário ocupa muito espaço e a lista fica pequena quando há muitos registros. O objetivo é dividir em duas telas: listagem e detalhe, seguindo o padrão Cockpit (ScopeHeader + tabela + botões de ação) e RiskDetail (formulário em página dedicada).

## Goals / Non-Goals

**Goals:**
- Tela de listagem com tabela em grid, filtro por nome, paginação, ações Incluir/Abrir/Excluir
- Tela de detalhe com formulário completo, suporte a criar (new) e editar (id) via rota
- Consistência visual com CockpitPage (tabela) e RiskDetailPage (formulário)
- Transição entre listagem e detalhe via React Router (navegação)

**Non-Goals:**
- Filtros avançados (categoria, probabilidade) na listagem — apenas filtro por nome
- Ordenação por colunas clicáveis
- Exportação da lista

## Decisions

### 1. Duas telas separadas com rotas distintas
**Decisão**: `/cadastros/riscos-padrao` para listagem, `/cadastros/riscos-padrao/:id` para detalhe (id="new" para criação). Navegação via `navigate()`.
**Alternativas**: Modal de edição sobre a listagem. Abas.
**Rationale**: Consistente com Cockpit (`/`) → RiskDetail (`/risco/:id`). Separação clara de responsabilidades. URLs bookmarkable.

### 2. Listagem com tabela simples + barra de ações
**Decisão**: Tabela com colunas: Nome, Categoria, Probabilidade, Impacto, Prioridade. Campo de busca por nome no topo. Botões: Incluir, Abrir, Excluir (padrão Cockpit).
**Alternativas**: Cards. Lista com scroll infinito.
**Rationale**: Visual mais limpo que o layout atual. Busca por nome cobre o caso de uso principal (encontrar template por nome). Paginação de 15 itens igual ao RiskTable.

### 3. Formulário de detalhe reaproveitando estrutura do RiscosPadraoPage
**Decisão**: Extrair a parte do formulário para `RiscosPadraoDetailPage`, mantendo as mesmas seções e campos.
**Rationale**: Aproveita o código já testado. Única diferença estrutural: sem lista lateral.

## Risks / Trade-offs

- **[Nenhum risco novo]** → Refatoração pura de frontend. API e banco inalterados.