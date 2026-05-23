## ADDED Requirements

### Requirement: Registro de histórico de alterações
O sistema SHALL registrar automaticamente no histórico toda alteração significativa em um risco, incluindo data, usuário, descrição da mudança e valores anteriores de probabilidade e impacto.

#### Scenario: Alterar probabilidade de um risco
- **WHEN** o usuário altera a probabilidade de "Baixa" para "Alta"
- **THEN** o sistema cria entrada no histórico com probabilidade_anterior = "Baixa", a nova probabilidade, data e usuário

#### Scenario: Alterar impacto de um risco
- **WHEN** o usuário altera o impacto de "Médio" para "Muito Alto"
- **THEN** o sistema cria entrada no histórico com impacto_anterior = "Médio"

### Requirement: Visualização da linha do tempo do risco
O sistema SHALL exibir a linha do tempo completa de um risco na tela de detalhes, ordenada cronologicamente.

#### Scenario: Exibir histórico de um risco com múltiplas alterações
- **WHEN** um risco possui 5 entradas de histórico
- **THEN** o sistema exibe as 5 entradas ordenadas da mais recente para a mais antiga

### Requirement: Histórico com cascade na exclusão do risco
O sistema SHALL remover todas as entradas de histórico quando o risco associado for excluído.

#### Scenario: Excluir risco com histórico
- **WHEN** o usuário exclui um risco que possui entradas de histórico
- **THEN** todas as entradas de histórico são removidas via ON DELETE CASCADE
