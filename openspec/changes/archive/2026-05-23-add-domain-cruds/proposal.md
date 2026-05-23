## Why

Os valores de domínio usados no cadastro de risco (Situações, Análise, Estratégia, Escopo, Fonte, Categoria) estão hardcoded como arrays constantes no `RiskDetailPage.tsx`, impossibilitando customização sem alteração de código. Unidades, Projetos e Gerentes já possuem tabelas e API própria, mas carecem de telas de cadastro. É necessário expor CRUDs na sidebar para que o usuário possa gerenciar todos esses domínios diretamente pela interface.

## What Changes

- Criar tabelas no SQLite para os domínios atualmente hardcoded: `tb_situacoes`, `tb_analises`, `tb_estrategias`, `tb_escopos`, `tb_fontes`, `tb_categorias`
- Adicionar seeds iniciais com os valores padrão já em uso
- Implementar endpoints REST (GET/POST/PUT/DELETE) para cada nova tabela
- Criar páginas de CRUD para cada domínio acessíveis pela sidebar:
  - Projetos (já tem tabela + API)
  - Unidades (já tem tabela + API)
  - Gerentes (já tem tabela + API)
  - Situações (novo)
  - Análise (novo)
  - Estratégia (novo)
  - Escopo (novo)
  - Fonte (novo)
  - Categoria (novo)
- Atualizar `RiskDetailPage` para buscar os valores de domínio da API em vez de arrays hardcoded
- Adicionar itens de navegação na sidebar com agrupamento "Cadastros"

## Capabilities

### New Capabilities
- `domain-cruds`: Páginas de CRUD na sidebar para gerenciar todas as tabelas de domínio (Unidades, Projetos, Gerentes, Situações, Análise, Estratégia, Escopo, Fonte, Categoria)

### Modified Capabilities
- `risk-management`: Substituir arrays hardcoded de domínio no RiskDetailPage por chamadas à API para carregar valores dinâmicos
- `project-structure`: Adicionar novos endpoints REST para tabelas de domínio (situações, análises, estratégias, escopos, fontes, categorias)
- `api-layer`: Estender a camada de API com endpoints CRUD para as novas tabelas de domínio

## Impact

- **Banco de dados**: 6 novas tabelas (`tb_situacoes`, `tb_analises`, `tb_estrategias`, `tb_escopos`, `tb_fontes`, `tb_categorias`) + migration + seeds
- **API**: 6 novos módulos de rota com CRUD completo (GET/POST/PUT/DELETE)
- **Frontend**: 9 novas páginas de cadastro, atualização do RiskDetailPage, novos itens na sidebar
- **Sidebar**: Reorganização com seção "Cadastros" agrupando os links de domínio
