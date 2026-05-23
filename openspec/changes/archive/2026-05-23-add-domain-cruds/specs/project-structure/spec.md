## ADDED Requirements

### Requirement: Tabelas de domínio para classificação de riscos
O sistema SHALL possuir tabelas `tb_situacoes`, `tb_analises`, `tb_estrategias`, `tb_escopos`, `tb_fontes` e `tb_categorias` com estrutura (id INTEGER PRIMARY KEY AUTOINCREMENT, nome TEXT UNIQUE NOT NULL) para armazenar os valores de domínio usados nos formulários de risco.

#### Scenario: Criar tabela de situações
- **WHEN** a migration é executada
- **THEN** a tabela `tb_situacoes` é criada com as constraints de unicidade

#### Scenario: Seeds populam valores padrão
- **WHEN** o banco é inicializado com zero registros nas tabelas de domínio
- **THEN** o seed insere os valores padrão: Situações (6), Análise (3), Estratégia (7), Escopo (4), Fonte (5), Categoria (4)
