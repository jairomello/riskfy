## MODIFIED Requirements

### Requirement: Estratégias de tratamento para ameaças e oportunidades
O sistema SHALL oferecer no dropdown de estratégia de tratamento as opções carregadas dinamicamente da API `/api/estrategias`, com valores padrão: Mitigar, Evitar, Transferir, Aceitar, Explorar, Compartilhar, Melhorar.

#### Scenario: Selecionar estratégia de mitigação
- **WHEN** o usuário seleciona "Mitigar" como estratégia
- **THEN** o sistema grava a estratégia no registro do risco

#### Scenario: Aceitar risco sem ação ativa
- **WHEN** o usuário seleciona "Aceitar" como estratégia
- **THEN** o sistema grava o risco com estratégia "Aceitar" indicando que a governança decidiu não atuar

### Requirement: Classificação de probabilidade e impacto em 5 níveis
O sistema SHALL oferecer dropdowns de probabilidade (Muito Baixa, Baixa, Média, Alta, Muito Alta) e impacto (Muito Baixo, Baixo, Médio, Alto, Muito Alto). Probabilidade e impacto permanecem como listas fixas por serem escalas padronizadas PMI.

#### Scenario: Selecionar probabilidade Alta e impacto Muito Alto
- **WHEN** o usuário seleciona "Alta" para probabilidade e "Muito Alto" para impacto
- **THEN** o sistema grava os valores e a prioridade calculada MUST ser "Crítica"

### Requirement: Situação do risco com estados dinâmicos
O sistema SHALL carregar as situações disponíveis via API `/api/situacoes` com valores padrão: Identificado, Em Análise, Em Mitigação, Contido, Ocorrido, Cancelado.

#### Scenario: Alterar situação de Identificado para Em Mitigação
- **WHEN** o usuário altera a situação de um risco de "Identificado" para "Em Mitigação"
- **THEN** o sistema atualiza o status e registra a mudança no histórico

### Requirement: Domínios de classificação carregados via API
O sistema SHALL carregar as opções de Escopo Afetado, Fonte, Categoria e Análise Status dinamicamente via API, substituindo os arrays hardcoded. Valores padrão equivalentes devem ser mantidos via seed.

#### Scenario: Carregar opções de escopo ao abrir formulário
- **WHEN** o formulário de detalhes do risco é aberto
- **THEN** o sistema busca via GET `/api/escopos` e popula o dropdown de Escopo Afetado

#### Scenario: Administrador customiza valores de domínio
- **WHEN** um novo valor de categoria é adicionado via página de cadastro
- **THEN** o novo valor aparece automaticamente no dropdown de Categoria do formulário de risco
