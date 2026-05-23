## ADDED Requirements

### Requirement: Servidor HTTP embutido com Bun.serve
O sistema SHALL utilizar `Bun.serve` como servidor HTTP, servindo tanto a SPA React quanto os endpoints REST na mesma porta.

#### Scenario: Servir frontend e API na mesma porta
- **WHEN** uma requisição GET é feita para `/`
- **THEN** o servidor retorna o HTML da SPA React

#### Scenario: Servir endpoint de API
- **WHEN** uma requisição GET é feita para `/api/riscos`
- **THEN** o servidor retorna JSON com a lista de riscos

### Requirement: Endpoints REST para unidades
O sistema SHALL prover endpoints GET `/api/unidades` (listar todas) e GET `/api/unidades/:id` (buscar por ID).

#### Scenario: Listar todas as unidades
- **WHEN** GET `/api/unidades` é requisitado
- **THEN** o sistema retorna array JSON com todas as unidades cadastradas

### Requirement: Endpoints REST para áreas, divisões e gerentes
O sistema SHALL prover endpoints GET de listagem para áreas, divisões e gerentes.

#### Scenario: Listar áreas
- **WHEN** GET `/api/areas` é requisitado
- **THEN** o sistema retorna array JSON com todas as áreas

#### Scenario: Listar gerentes
- **WHEN** GET `/api/gerentes` é requisitado
- **THEN** o sistema retorna array JSON com todos os gerentes

### Requirement: Endpoints REST para projetos com filtros
O sistema SHALL prover GET `/api/projetos` com query params opcionais para filtrar por unidade, área e divisão.

#### Scenario: Listar projetos filtrados por unidade
- **WHEN** GET `/api/projetos?unidade=1` é requisitado
- **THEN** o sistema retorna apenas projetos com id_unidade = 1

#### Scenario: Listar todos os projetos
- **WHEN** GET `/api/projetos` sem query params é requisitado
- **THEN** o sistema retorna todos os projetos

### Requirement: Endpoints REST CRUD para riscos
O sistema SHALL prover GET `/api/riscos` (listar com filtros), GET `/api/riscos/:id` (detalhe), POST `/api/riscos` (criar), PUT `/api/riscos/:id` (atualizar), DELETE `/api/riscos/:id` (excluir).

#### Scenario: Listar riscos filtrados por projeto
- **WHEN** GET `/api/riscos?projeto=5` é requisitado
- **THEN** o sistema retorna apenas riscos do projeto com id 5

#### Scenario: Criar novo risco
- **WHEN** POST `/api/riscos` com body JSON válido é requisitado
- **THEN** o sistema cria o risco e retorna o registro criado com ID gerado

#### Scenario: Atualizar risco existente
- **WHEN** PUT `/api/riscos/10` com campos alterados é requisitado
- **THEN** o sistema atualiza o risco e retorna o registro modificado

#### Scenario: Excluir risco
- **WHEN** DELETE `/api/riscos/10` é requisitado
- **THEN** o sistema remove o risco e seus dependentes (vínculos, histórico) e retorna status 204

### Requirement: Endpoints REST para riscos padrão
O sistema SHALL prover GET `/api/riscos-padrao` (listar) e POST `/api/riscos-padrao` (criar).

#### Scenario: Listar riscos padrão
- **WHEN** GET `/api/riscos-padrao` é requisitado
- **THEN** o sistema retorna array JSON com todos os riscos padrão

### Requirement: Endpoints REST para histórico de risco
O sistema SHALL prover GET `/api/riscos/:id/historico` para listar o histórico de um risco específico.

#### Scenario: Listar histórico de um risco
- **WHEN** GET `/api/riscos/5/historico` é requisitado
- **THEN** o sistema retorna array JSON com todas as entradas de histórico do risco 5, ordenadas por data decrescente

### Requirement: Respostas com formato JSON e tratamento de erros
O sistema SHALL retornar todas as respostas em formato JSON com Content-Type `application/json` e códigos HTTP apropriados (200, 201, 204, 400, 404, 500).

#### Scenario: Recurso não encontrado
- **WHEN** GET `/api/riscos/9999` para ID inexistente é requisitado
- **THEN** o sistema retorna status 404 com mensagem de erro em JSON

#### Scenario: Dados inválidos na criação
- **WHEN** POST `/api/riscos` com campos obrigatórios ausentes é requisitado
  - **THEN** o sistema retorna status 400 com detalhes dos campos faltantes

### Requirement: Endpoints REST para domínios de classificação
O sistema SHALL prover endpoints GET/POST para `/api/situacoes`, `/api/analises`, `/api/estrategias`, `/api/escopos`, `/api/fontes`, `/api/categorias` e GET/PUT/DELETE para cada recurso por ID.

#### Scenario: Listar todas as situações
- **WHEN** GET `/api/situacoes` é requisitado
- **THEN** o sistema retorna array JSON com todas as situações cadastradas ordenadas por nome

#### Scenario: Criar nova situação
- **WHEN** POST `/api/situacoes` com body `{"nome": "Novo Status"}` é requisitado
- **THEN** o sistema cria a situação e retorna o registro com ID e nome

#### Scenario: Editar situação existente
- **WHEN** PUT `/api/situacoes/3` com body `{"nome": "Status Alterado"}` é requisitado
- **THEN** o sistema atualiza o nome e retorna o registro modificado

#### Scenario: Excluir situação
- **WHEN** DELETE `/api/situacoes/3` é requisitado
- **THEN** o sistema remove o registro e retorna status 204

#### Scenario: Nome duplicado na criação
- **WHEN** POST `/api/situacoes` com nome já existente é requisitado
- **THEN** o sistema retorna status 400 com mensagem de erro de unicidade
