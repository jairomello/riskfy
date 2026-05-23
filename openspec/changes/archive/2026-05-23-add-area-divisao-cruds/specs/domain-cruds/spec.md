## ADDED Requirements

### Requirement: Página de CRUD para Áreas
O sistema SHALL disponibilizar na seção "Cadastros" da sidebar um link "Áreas" que leva a uma página de gerenciamento de áreas organizacionais com as operações de listar, criar, editar e excluir.

#### Scenario: Acessar cadastro de Áreas pela sidebar
- **WHEN** o usuário clica em "Áreas" na seção "Cadastros" da sidebar
- **THEN** o sistema exibe a página de CRUD de áreas com lista, formulário de inclusão e ações de editar/excluir

#### Scenario: Criar nova área
- **WHEN** o usuário digita um nome de área e clica "Adicionar"
- **THEN** o sistema cria a área via POST `/api/areas` e a exibe na lista

#### Scenario: Editar área existente
- **WHEN** o usuário clica em editar uma área, altera o nome e confirma
- **THEN** o sistema envia PUT `/api/areas/:id` e atualiza a listagem

### Requirement: Página de CRUD para Divisões
O sistema SHALL disponibilizar na seção "Cadastros" da sidebar um link "Divisões" que leva a uma página de gerenciamento de divisões organizacionais com as operações de listar, criar, editar e excluir.

#### Scenario: Acessar cadastro de Divisões pela sidebar
- **WHEN** o usuário clica em "Divisões" na seção "Cadastros" da sidebar
- **THEN** o sistema exibe a página de CRUD de divisões com lista, formulário de inclusão e ações de editar/excluir

#### Scenario: Criar nova divisão
- **WHEN** o usuário digita um nome de divisão e clica "Adicionar"
- **THEN** o sistema cria a divisão via POST `/api/divisoes` e a exibe na lista

#### Scenario: Editar divisão existente
- **WHEN** o usuário clica em editar uma divisão, altera o nome e confirma
- **THEN** o sistema envia PUT `/api/divisoes/:id` e atualiza a listagem
