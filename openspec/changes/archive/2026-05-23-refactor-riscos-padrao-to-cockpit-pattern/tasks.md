## 1. Listagem — RiscosPadraoListPage

- [x] 1.1 Criar `RiscosPadraoListPage.tsx` com tabela: colunas Nome, Categoria, Probabilidade, Impacto, Prioridade
- [x] 1.2 Adicionar campo de filtro por nome (busca local)
- [x] 1.3 Implementar barra de ações: botões Incluir, Abrir, Excluir
- [x] 1.4 Implementar seleção de linha e ações habilitadas/desabilitadas
- [x] 1.5 Adicionar paginação de 15 itens por página

## 2. Detalhe — RiscosPadraoDetailPage

- [x] 2.1 Criar `RiscosPadraoDetailPage.tsx` com formulário completo (extraído do RiscosPadraoPage atual)
- [x] 2.2 Suportar modo criar (id="new") e modo editar (id numérico) via useParams
- [x] 2.3 Botão "← Voltar" para retornar à listagem

## 3. Rotas e Navegação

- [x] 3.1 Atualizar `App.tsx`: remover import de `RiscosPadraoPage`, adicionar `RiscosPadraoListPage` + `RiscosPadraoDetailPage`
- [x] 3.2 Adicionar rota `/cadastros/riscos-padrao/:id` e atualizar rota `/cadastros/riscos-padrao` (list)
- [x] 3.3 Remover arquivo `RiscosPadraoPage.tsx`

## 4. Validação

- [x] 4.1 Testar fluxo: listagem → Incluir → preencher → Gravar → volta listagem com novo item
- [x] 4.2 Testar fluxo: listagem → selecionar → Abrir → editar → Gravar → volta listagem atualizada
- [x] 4.3 Testar fluxo: listagem → selecionar → Excluir → item removido