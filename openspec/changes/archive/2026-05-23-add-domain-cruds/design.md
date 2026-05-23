## Context

O Riskfy possui 6 domínios hardcoded como arrays constantes no `RiskDetailPage.tsx`: Situações, Análise, Estratégia, Escopo, Fonte, Categoria. Outros 3 domínios (Unidades, Projetos, Gerentes) já têm tabelas e API mas não possuem telas de cadastro na interface. O sistema usa SQLite via `bun:sqlite`, API REST via `Bun.serve`, e frontend React com Context API. A sidebar já tem navegação com ícones SVG.

## Goals / Non-Goals

**Goals:**
- Criar 6 novas tabelas de domínio com estrutura simples (id + nome)
- Adicionar endpoints CRUD REST para cada tabela seguindo o padrão existente
- Criar 9 páginas de cadastro com formulários simples (lista + criar/editar/excluir)
- Agrupar links de cadastro na sidebar sob uma seção "Cadastros" colapsável
- Fazer RiskDetailPage buscar valores de domínio da API em vez de arrays hardcoded
- Manter seeds com os valores padrão atuais para não quebrar riscos existentes

**Non-Goals:**
- Relacionamentos complexos entre domínios (ex: filtrar categorias por escopo)
- Validação de exclusão com riscos vinculados (o banco já tem foreign keys)
- Paginação nas páginas de cadastro (listas são pequenas)
- Ordenação customizada ou drag-and-drop
- Migração automática de dados existentes (riscos já usam strings, não IDs)

## Decisions

### 1. Estrutura de tabela mínima (id + nome)
**Decisão**: Cada tabela de domínio terá apenas `id` (PK autoincrement) e `nome` (UNIQUE NOT NULL). As colunas de risco que referenciam esses domínios continuam como TEXT armazenando o nome diretamente, sem foreign key.
**Alternativas**: Usar ID estrangeiro na tb_riscos com JOIN. Criar campos extras como descrição ou ordenação.
**Rationale**: Manter compatibilidade com riscos existentes que armazenam strings. Evitar migração de dados complexa. Simplicidade para CRUDs básicos — o risco salva o nome, a tabela de domínio serve como fonte de opções válidas.

### 2. API seguindo padrão existente de unidades/áreas
**Decisão**: Cada módulo de API (situacoes.ts, analises.ts, etc.) exporta uma função de rota seguindo o padrão de `unidades.ts`: GET lista, POST criar, GET/:id, PUT/:id, DELETE/:id.
**Alternativas**: API genérica com parâmetro de tabela. Usar um único módulo com switch.
**Rationale**: Padrão já estabelecido no projeto. Separação por recurso facilita manutenção. Evita acoplamento.

### 3. Componente de página de cadastro reutilizável
**Decisão**: Criar um componente genérico `DomainCrudPage` que recebe configuração (título, endpoint, campos) e renderiza lista + formulário inline de adicionar/editar.
**Alternativas**: 9 páginas individuais. Um formulário genérico com props.
**Rationale**: Evita duplicação massiva de código. As 9 páginas têm comportamento idêntico (lista, adicionar, editar nome, excluir). Redução de ~200 linhas para ~50.

### 4. Sidebar com seção colapsável "Cadastros"
**Decisão**: Adicionar abaixo dos links existentes (Cockpit, Riscos) uma seção "Cadastros" com toggle expandir/recolher, listando os 9 links de domínio.
**Alternativas**: Submenu dropdown. Página de índice de cadastros.
**Rationale**: Mantém navegação plana e visível. Toggle evita poluição visual quando não em uso. Padrão comum em aplicações enterprise (ex: Azure DevOps, Jira).

### 5. RiskDetailPage consumindo API para dropdowns
**Decisão**: Substituir arrays constantes por `useEffect` + `fetch` para cada domínio, armazenando em estado local. Manter fallback para os valores padrão durante carregamento.
**Alternativas**: Context API para compartilhar listas de domínio entre componentes. Carregar tudo no App.
**Rationale**: Minimiza mudanças no RiskDetailPage. Os dropdowns só são usados ali. Evita estado global desnecessário.

## Risks / Trade-offs

- **[Duplicação de nomes]** → Se dois domínios diferentes tiverem o mesmo nome, exclusão de um não afeta o outro (tabelas independentes). Mitigação: Nomes são UNIQUE apenas dentro da própria tabela.
- **[Riscos existentes]** → Riscos já cadastrados armazenam strings. Se um valor de domínio for renomeado, riscos antigos mantêm o nome antigo. Mitigação: Documentar que renomear não atualiza riscos existentes — é intencional para rastreabilidade.
- **[Carga inicial da API]** → RiskDetailPage fará 6 chamadas fetch ao abrir. Mitigação: Dados são pequenos e locais (SQLite), latência desprezível.
- **[Seed data]** → Precisa ser consistente com o que RiskDetailPage espera como valores iniciais. Mitigação: Usar exatamente os mesmos valores das constantes atuais do código.

## Open Questions

<!-- Nenhuma pendência -->
