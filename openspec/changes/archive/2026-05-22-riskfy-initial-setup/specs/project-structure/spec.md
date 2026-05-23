## ADDED Requirements

### Requirement: CRUD de Unidades Organizacionais
O sistema SHALL permitir criar, listar, editar e excluir unidades organizacionais com nome único.

#### Scenario: Criar unidade com sucesso
- **WHEN** o usuário submete um nome de unidade não existente
- **THEN** o sistema cria a unidade e a disponibiliza nos filtros de escopo

#### Scenario: Nome de unidade duplicado
- **WHEN** o usuário submete um nome de unidade já existente
- **THEN** o sistema rejeita a criação com mensagem de erro de unicidade

### Requirement: CRUD de Áreas
O sistema SHALL permitir criar, listar, editar e excluir áreas com nome único.

#### Scenario: Criar área com sucesso
- **WHEN** o usuário submite um nome de área não existente
- **THEN** o sistema cria a área e a disponibiliza nos filtros de escopo

### Requirement: CRUD de Divisões
O sistema SHALL permitir criar, listar, editar e excluir divisões com nome único.

#### Scenario: Criar divisão com sucesso
- **WHEN** o usuário submite um nome de divisão não existente
- **THEN** o sistema cria a divisão e a disponibiliza nos filtros de escopo

### Requirement: CRUD de Gerentes
O sistema SHALL permitir criar, listar, editar e excluir gerentes com nome único e email opcional.

#### Scenario: Criar gerente com email
- **WHEN** o usuário submite nome e email de um gerente não existente
- **THEN** o sistema cria o gerente e o disponibiliza para associação a projetos

### Requirement: CRUD de Projetos com vínculos hierárquicos
O sistema SHALL permitir criar projetos com código único, vinculados obrigatoriamente a uma unidade, área, divisão e gerente.

#### Scenario: Criar projeto com todos os vínculos
- **WHEN** o usuário submite um projeto com código, unidade, área, divisão e gerente válidos
- **THEN** o sistema cria o projeto com integridade referencial garantida

#### Scenario: Código de projeto duplicado
- **WHEN** o usuário submite um código de projeto já existente
- **THEN** o sistema rejeita a criação com mensagem de erro de unicidade

#### Scenario: Listar projetos por unidade
- **WHEN** o sistema recebe uma requisição de projetos filtrados por unidade
- **THEN** o sistema retorna apenas os projetos associados àquela unidade

### Requirement: Integridade referencial da estrutura
O sistema SHALL garantir que projetos não possam referenciar unidades, áreas, divisões ou gerentes inexistentes via foreign keys no SQLite.

#### Scenario: Foreign key constraint em projeto
- **WHEN** uma tentativa de inserir projeto com id_unidade inexistente ocorre
- **THEN** o SQLite rejeita a operação com erro de foreign key constraint
