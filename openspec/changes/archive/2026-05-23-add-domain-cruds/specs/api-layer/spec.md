## ADDED Requirements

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
