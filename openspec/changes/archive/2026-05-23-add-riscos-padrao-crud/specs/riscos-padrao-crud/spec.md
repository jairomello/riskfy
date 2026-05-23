## ADDED Requirements

### Requirement: Página de cadastro de Riscos Padrão
O sistema SHALL disponibilizar na seção "Cadastros" da sidebar um link "Riscos Padrão" que leva a uma página de gerenciamento com formulário completo contendo os mesmos campos do cadastro de risco, excluindo Projeto, Referência a Risco Padrão, Situação, Análise, Data Limite e Vínculos.

#### Scenario: Criar risco padrão completo
- **WHEN** o usuário preenche nome, descrição, probabilidade, impacto e demais campos e clica "Gravar"
- **THEN** o sistema cria o risco padrão com todos os dados e o exibe na listagem

#### Scenario: Editar risco padrão existente
- **WHEN** o usuário seleciona um risco padrão da lista, altera campos e clica "Gravar"
- **THEN** o sistema atualiza o registro e reflete as alterações na listagem

#### Scenario: Excluir risco padrão
- **WHEN** o usuário clica "Excluir" em um risco padrão e confirma
- **THEN** o sistema remove o registro da lista

### Requirement: Auto-preenchimento de campos ao selecionar risco padrão
O sistema SHALL preencher automaticamente todos os campos compatíveis do formulário de risco quando o usuário selecionar um risco padrão, desde que o campo de destino esteja vazio.

#### Scenario: Preencher formulário com dados do risco padrão
- **WHEN** o usuário seleciona um risco padrão que possui descrição, probabilidade "Alta", impacto "Alto" e categoria "Cronograma"
- **THEN** os campos de descrição, probabilidade, impacto e categoria do formulário são preenchidos com os valores do risco padrão

#### Scenario: Campos já preenchidos não são sobrescritos
- **WHEN** o usuário já digitou uma descrição personalizada e depois seleciona um risco padrão
- **THEN** a descrição do usuário é preservada; apenas campos vazios recebem os valores do risco padrão

### Requirement: API REST completa para riscos padrão
O sistema SHALL prover endpoints GET `/api/riscos-padrao` (listar), POST (criar), PUT `/api/riscos-padrao/:id` (atualizar) e DELETE `/api/riscos-padrao/:id` (excluir).

#### Scenario: Atualizar risco padrão
- **WHEN** PUT `/api/riscos-padrao/1` com novos valores nos campos
- **THEN** o sistema atualiza o registro e retorna os dados modificados

#### Scenario: Excluir risco padrão
- **WHEN** DELETE `/api/riscos-padrao/1` é requisitado
- **THEN** o sistema remove o registro e retorna status 204
