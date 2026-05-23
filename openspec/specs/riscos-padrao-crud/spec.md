## MODIFIED Requirements

### Requirement: Página de cadastro de Riscos Padrão
O sistema SHALL disponibilizar na seção "Cadastros" da sidebar um link "Riscos Padrão" que leva a uma tela de listagem com grid, filtro por nome e ações de Incluir, Abrir e Excluir. Ao clicar em Incluir ou Abrir, o sistema navega para a tela de detalhe com formulário completo.

#### Scenario: Listar riscos padrão com busca
- **WHEN** o usuário digita "Orçamento" no campo de filtro da listagem
- **THEN** a tabela exibe apenas os riscos padrão cujo nome contém "Orçamento"

#### Scenario: Criar novo risco padrão via Incluir
- **WHEN** o usuário clica "Incluir" na tela de listagem
- **THEN** o sistema navega para `/cadastros/riscos-padrao/new` com formulário em branco

#### Scenario: Abrir risco padrão existente
- **WHEN** o usuário seleciona um risco na tabela e clica "Abrir"
- **THEN** o sistema navega para `/cadastros/riscos-padrao/:id` com formulário preenchido

#### Scenario: Excluir risco padrão da listagem
- **WHEN** o usuário seleciona um risco e clica "Excluir" confirmando a ação
- **THEN** o sistema remove o registro via DELETE e atualiza a listagem

#### Scenario: Editar e gravar no formulário de detalhe
- **WHEN** o usuário altera campos no formulário de detalhe e clica "Gravar"
- **THEN** o sistema envia PUT e retorna à listagem com os dados atualizados