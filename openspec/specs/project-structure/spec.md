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

### Requirement: Tabelas de domínio para classificação de riscos
O sistema SHALL possuir tabelas `tb_situacoes`, `tb_analises`, `tb_estrategias`, `tb_escopos`, `tb_fontes` e `tb_categorias` com estrutura (id INTEGER PRIMARY KEY AUTOINCREMENT, nome TEXT UNIQUE NOT NULL) para armazenar os valores de domínio usados nos formulários de risco.

#### Scenario: Criar tabela de situações
- **WHEN** a migration é executada
- **THEN** a tabela `tb_situacoes` é criada com as constraints de unicidade

#### Scenario: Seeds populam valores padrão
- **WHEN** o banco é inicializado com zero registros nas tabelas de domínio
- **THEN** o seed insere os valores padrão: Situações (6), Análise (3), Estratégia (7), Escopo (4), Fonte (5), Categoria (4)
