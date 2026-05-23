## Context

A tabela `tb_riscos_padrao` existe com estrutura mínima: `id`, `nome_risco_padrao` (UNIQUE), `descricao_base`, `categoria_sugerida`. A API (`riscos-padrao.ts`) tem GET (listar) e POST (criar com 3 campos). O `RiskDetailPage` já tem um dropdown "Risco Padrão" que carrega a lista via `fetch('/api/riscos-padrao')` e preenche `descricao_risco` e `categoria_risco` baseado no item selecionado.

## Goals / Non-Goals

**Goals:**
- Expandir schema da tabela com campos espelhados de tb_riscos, exceto: id_projeto, id_risco_padrao, situacao, analise_status, data_limite_resolucao
- Adicionar PUT e DELETE na API
- Criar página de CRUD para riscos padrão na sidebar
- Auto-preenchimento completo no RiskDetailPage: todos os campos compatíveis

**Non-Goals:**
- Vínculos (EAP/Tarefa/Produto) para riscos padrão
- Histórico para riscos padrão
- Vinculação direta de riscos padrão a projetos

## Decisions

### 1. Estrutura da tabela espelhada de tb_riscos
**Decisão**: Copiar colunas de tb_riscos exceto as organizacionais. Nome da coluna mantém o mesmo (ex: `descricao_risco`, `probabilidade`). Adicionar `nome_risco_padrao` como identificador.
**Rationale**: Facilita o auto-preenchimento — o código no frontend faz `setForm({ ...camposDoPadrao })` diretamente, sem mapeamento de nomes.

### 2. Página de cadastro usando formulário completo dedicado
**Decisão**: Criar `RiscosPadraoPage` com formulário próprio, similar ao RiskDetailPage mas sem campos organizacionais. Campos divididos em seções: Identificação, Descrição, Métricas, Gatilhos.
**Alternativas**: Adaptar DomainCrudPage (não suporta múltiplos campos de tipos diferentes).
**Rationale**: Formulário com dropdowns, textareas e campos numéricos requer layout específico. DomainCrudPage é adequado apenas para CRUDs de campo único.

### 3. Auto-preenchimento via cópia direta de campos
**Decisão**: Ao selecionar risco padrão, copiar diretamente todos os campos compatíveis para o form state. Campos já preenchidos pelo usuário não são sobrescritos.
**Alternativas**: Preencher apenas campos vazios. Confirmar antes de sobrescrever.
**Rationale**: Comportamento atual já preenche descricao e categoria se vazios. Expandir para todos os campos com a mesma lógica: só preenche se o campo destino estiver vazio/zerado.

### 4. Migration sem perda de dados
**Decisão**: `ALTER TABLE tb_riscos_padrao ADD COLUMN ...` com `IF NOT EXISTS` via try/catch (SQLite não suporta `ADD COLUMN IF NOT EXISTS` nativamente). Colunas novas com valor DEFAULT NULL.
**Rationale**: Preserva seeds e dados existentes. Colunas adicionadas são opcionais (NULL), compatível com registros antigos.

## Risks / Trade-offs

- **[Colunas NULL em registros antigos]** → Riscos padrão criados antes da expansão terão NULL nos novos campos. Mitigação: Seeds atualizados cobrem os 3 registros iniciais.
- **[Duplicação de estrutura]** → tb_riscos_padrao e tb_riscos têm colunas similares mas propósitos diferentes. Mitigação: Documentado; são entidades distintas (template vs instância).
