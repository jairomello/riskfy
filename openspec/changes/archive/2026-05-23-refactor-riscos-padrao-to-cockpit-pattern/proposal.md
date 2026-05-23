## Why

A implementação atual do cadastro de riscos padrão (`add-riscos-padrao-crud`) usa layout de lista + formulário lado a lado em uma única tela. Esse modelo fica poluído visualmente, especialmente com um formulário extenso (4 seções, ~17 campos). O padrão Cockpit (lista em grid com filtros → abrir detalhe) é mais consistente com o restante da aplicação e escala melhor quando houver muitos riscos padrão cadastrados.

## What Changes

- Substituir `RiscosPadraoPage` (tela única) por arquitetura de duas telas no modelo Cockpit:
  - **Tela de listagem** (`/cadastros/riscos-padrao`): Grid/tabela com todos os riscos padrão, filtro por nome, botões Incluir / Abrir / Excluir
  - **Tela de detalhe** (`/cadastros/riscos-padrao/:id`): Formulário completo para criar (id="new") ou editar risco padrão
- Remover `RiscosPadraoPage.tsx` e criar `RiscosPadraoListPage.tsx` + `RiscosPadraoDetailPage.tsx`
- Adicionar rota `/cadastros/riscos-padrao/:id` no React Router

## Capabilities

### Modified Capabilities
- `riscos-padrao-crud`: Refatorar de single-page para Cockpit-style (listagem + detalhe separados)

## Impact

- **Arquivos removidos**: `src/features/cadastros/RiscosPadraoPage.tsx`
- **Arquivos novos**: `src/features/cadastros/RiscosPadraoListPage.tsx`, `src/features/cadastros/RiscosPadraoDetailPage.tsx`
- **Arquivos modificados**: `App.tsx` (nova rota + rename), `Sidebar.tsx` (link inalterado, mesma URL base)
- **API**: Sem alterações (já tem GET/POST/PUT/DELETE completos)