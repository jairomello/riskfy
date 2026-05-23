## ADDED Requirements

### Requirement: Página de CRUD de domínios na sidebar
O sistema SHALL disponibilizar na sidebar uma seção "Cadastros" com links para páginas de gerenciamento de cada tabela de domínio: Unidades, Projetos, Gerentes, Situações, Análise, Estratégia, Escopo, Fonte, Categoria.

#### Scenario: Acessar cadastro de Situações pela sidebar
- **WHEN** o usuário clica em "Situações" na seção "Cadastros" da sidebar
- **THEN** o sistema exibe a página de CRUD de situações com lista, formulário de inclusão e ações de editar/excluir

#### Scenario: Seção Cadastros colapsável
- **WHEN** o usuário clica no toggle da seção "Cadastros"
- **THEN** a lista de links de cadastro é recolhida ou expandida alternadamente

### Requirement: CRUD de domínio com nome único
O sistema SHALL permitir criar, listar, editar e excluir registros de cada domínio, garantindo unicidade de nome via constraint UNIQUE no banco.

#### Scenario: Criar novo valor de domínio
- **WHEN** o usuário digita um nome no campo de texto e clica "Adicionar"
- **THEN** o sistema envia POST para o endpoint do domínio e o novo valor aparece na lista

#### Scenario: Editar valor de domínio existente
- **WHEN** o usuário clica em editar, altera o nome e confirma
- **THEN** o sistema envia PUT para o endpoint e atualiza a listagem

#### Scenario: Excluir valor de domínio
- **WHEN** o usuário clica em excluir um valor e confirma
- **THEN** o sistema envia DELETE para o endpoint e remove o item da lista

#### Scenario: Nome duplicado
- **WHEN** o usuário tenta criar ou editar com um nome já existente naquele domínio
- **THEN** o sistema exibe mensagem de erro informando que o valor já existe

### Requirement: Projetos com formulário de vínculos hierárquicos
O sistema SHALL permitir criar e editar projetos com código único, vinculados a uma unidade, área, divisão e gerente, todos selecionáveis via dropdowns populados pelas respectivas tabelas de domínio.

#### Scenario: Criar projeto com vínculos
- **WHEN** o usuário preenche código e seleciona unidade, área, divisão e gerente nos dropdowns e submete
- **THEN** o sistema cria o projeto com as foreign keys correspondentes

#### Scenario: Código de projeto duplicado
- **WHEN** o usuário submete um código de projeto já existente
- **THEN** o sistema rejeita com mensagem de erro de unicidade
