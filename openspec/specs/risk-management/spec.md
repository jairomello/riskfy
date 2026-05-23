## ADDED Requirements

### Requirement: Cadastro completo de risco PMI-compliant
O sistema SHALL permitir criar riscos com todos os campos definidos: nome, descrição, contexto/motivo, consequências internas, consequências para o cliente, escopo afetado, fonte, categoria, probabilidade, impacto, prioridade, estratégia de tratamento, análise status, esforço estimado, custo estimado, data limite e gatilhos.

#### Scenario: Criar risco com todos os campos obrigatórios
- **WHEN** o usuário preenche nome, descrição, probabilidade e impacto e submete
- **THEN** o sistema cria o risco vinculado ao projeto selecionado com ID auto-incrementado

#### Scenario: Campos obrigatórios ausentes
- **WHEN** o usuário tenta gravar sem nome, descrição, probabilidade ou impacto
- **THEN** o sistema bloqueia a gravação e exibe indicadores visuais nos campos faltantes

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

### Requirement: Cálculo automático de prioridade
O sistema SHALL calcular a prioridade com base na combinação de probabilidade e impacto, resultando em Baixa, Média, Alta ou Crítica.

#### Scenario: Prioridade calculada automaticamente
- **WHEN** probabilidade é "Muito Alta" e impacto é "Alto"
- **THEN** o sistema define prioridade como "Crítica"

#### Scenario: Prioridade definida manualmente
- **WHEN** o usuário sobrescreve a prioridade calculada
- **THEN** o sistema aceita o valor manual

### Requirement: Situação do risco com estados dinâmicos
O sistema SHALL carregar as situações disponíveis via API `/api/situacoes` com valores padrão: Identificado, Em Análise, Em Mitigação, Contido, Ocorrido, Cancelado.

#### Scenario: Alterar situação de Identificado para Em Mitigação
- **WHEN** o usuário altera a situação de um risco de "Identificado" para "Em Mitigação"
- **THEN** o sistema atualiza o status e registra a mudança no histórico

### Requirement: Data limite de resolução com alerta visual de inadimplência
O sistema SHALL exibir borda vermelha indicativa quando a data limite de resolução for anterior à data atual e a situação for "Identificado".

#### Scenario: Risco com data limite expirada
- **WHEN** a data limite é 2026-05-01, hoje é 2026-05-21, e situação é "Identificado"
- **THEN** o sistema exibe borda vermelha no registro indicando "Crítico/Inadimplente"

#### Scenario: Risco com data limite futura
- **WHEN** a data limite é futura
- **THEN** o sistema exibe o registro sem marcação visual especial

### Requirement: Vínculo com EAP, Tarefa ou Produto
O sistema SHALL permitir vincular um risco a identificadores externos do tipo EAP, Tarefa ou Produto.

#### Scenario: Vincular risco a pacote de trabalho EAP
- **WHEN** o usuário informa tipo "EAP" e identificador "1.2.3.1"
- **THEN** o sistema cria o vínculo associado ao risco

#### Scenario: Múltiplos vínculos por risco
- **WHEN** o usuário adiciona dois vínculos diferentes ao mesmo risco
- **THEN** o sistema armazena ambos os vínculos com IDs independentes

### Requirement: Campos financeiros de esforço e custo
O sistema SHALL oferecer campos numéricos para esforço estimado (horas decimais) e custo estimado (moeda R$), com valor padrão 0.00.

#### Scenario: Preencher esforço e custo
- **WHEN** o usuário informa esforço de 40.5 horas e custo de R$ 15.000,00
- **THEN** o sistema grava os valores com precisão decimal

### Requirement: Edição e exclusão de riscos
O sistema SHALL permitir editar qualquer campo de um risco existente e excluir riscos com cascade em vínculos e histórico.

#### Scenario: Editar risco existente
- **WHEN** o usuário altera a descrição de um risco e clica Gravar
- **THEN** o sistema atualiza o registro e o timestamp `atualizado_em`

#### Scenario: Excluir risco com vínculos e histórico
- **WHEN** o usuário exclui um risco que possui vínculos e entradas de histórico
- **THEN** o sistema remove o risco e todos os registros dependentes via ON DELETE CASCADE

### Requirement: Domínios de classificação carregados via API
O sistema SHALL carregar as opções de Escopo Afetado, Fonte, Categoria e Análise Status dinamicamente via API, substituindo os arrays hardcoded. Valores padrão equivalentes devem ser mantidos via seed.

#### Scenario: Carregar opções de escopo ao abrir formulário
- **WHEN** o formulário de detalhes do risco é aberto
- **THEN** o sistema busca via GET `/api/escopos` e popula o dropdown de Escopo Afetado

#### Scenario: Administrador customiza valores de domínio
- **WHEN** um novo valor de categoria é adicionado via página de cadastro
- **THEN** o novo valor aparece automaticamente no dropdown de Categoria do formulário de risco
