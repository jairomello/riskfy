## Why

O Riskfy é um sistema de gerenciamento de riscos baseado no PMI (PMBOK) que precisa ser construído do zero. A organização necessita de uma ferramenta pragmática, desktop-first, que permita identificar, analisar, planejar respostas e monitorar riscos de projetos em múltiplos níveis hierárquicos (Unidade, Área, Divisão, Projeto) com navegação em cascata e matriz qualitativa 5x5. A stack definida é Bun + React (SPA) + SQLite local, eliminando dependências de infraestrutura externa.

## What Changes

- **Novo sistema completo**: Criação de uma SPA React com tema Slate (dark/light), layout desktop-first de alta densidade
- **Banco de dados SQLite**: Modelagem completa com tabelas de estrutura organizacional (unidades, áreas, divisões, gerentes, projetos), riscos padrão, transações de risco, vínculos EAP e histórico
- **API interna Bun**: Servidor embutido (`Bun.serve`) com endpoints REST para CRUD de riscos e entidades organizacionais
- **Autenticação simplificada**: Login com credenciais fixas (`admin/admin`) e flag no localStorage
- **Navegação hierárquica em cascata**: Filtros conectados (Unidade → Área → Divisão → Projeto) com atualização reativa da listagem
- **Formulário PMI-compliant**: Cadastro completo de riscos com métricas qualitativas, estratégias de tratamento (ameaças e oportunidades), campos financeiros e gatilhos
- **Matriz 5x5 interativa**: Visualização de Probabilidade x Impacto com filtragem por clique nos quadrantes
- **Gráfico de tendência**: Linha de evolução do índice agregado de risco ao longo do tempo
- **Regra de criticidade**: Data limite de resolução com marcação visual de risco "Crítico/Inadimplente"
- **Reaproveitamento de riscos padrão**: Herança de descrição, impactos e gatilhos de riscos base

## Capabilities

### New Capabilities

- `project-structure`: Estrutura organizacional completa — CRUD de unidades, áreas, divisões, gerentes e projetos com relacionamentos hierárquicos
- `risk-management`: Motor principal de gestão de riscos — formulário PMI-compliant com todos os campos de identificação, análise qualitativa, estratégia de tratamento (ameaças e oportunidades), campos financeiros e gatilhos
- `scope-navigation`: Navegação hierárquica em cascata — filtros conectados (Unidade → Área → Divisão → Projeto) com atualização reativa e visão consolidada corporativa
- `risk-matrix`: Matriz 5x5 de Probabilidade x Impacto — visualização interativa com contagem por quadrante e filtragem por clique
- `risk-standards`: Cadastro de riscos padrão — reutilização de descrições, impactos e gatilhos comuns entre projetos
- `auth`: Autenticação simplificada — login com credenciais fixas e sessão via localStorage
- `risk-history`: Histórico e evolução de riscos — linha do tempo de alterações com rastreabilidade de mudanças
- `api-layer`: Camada de API REST interna — servidor Bun embutido com endpoints para todas as operações CRUD

### Modified Capabilities

_(Nenhuma capacidade existente — sistema sendo criado do zero)_

## Impact

- **Dependências**: Bun runtime, React, Tailwind CSS, pacote `bun:sqlite` ou driver SQLite3
- **Infraestrutura**: Aplicação local single-user, sem necessidade de servidor externo ou banco de dados remoto
- **APIs**: Endpoints REST internos servidos pelo próprio Bun (`Bun.serve`)
- **Dados**: Arquivo SQLite local com schema completo de 10+ tabelas e integridade referencial
- **Segurança**: Autenticação básica sem JWT/OAuth — adequada para uso interno single-user neste estágio
