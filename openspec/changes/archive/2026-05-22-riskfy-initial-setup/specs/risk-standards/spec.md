## ADDED Requirements

### Requirement: Cadastro de riscos padrão
O sistema SHALL permitir criar riscos padrão com nome único, descrição base e categoria sugerida, servindo como templates para riscos recorrentes.

#### Scenario: Criar risco padrão
- **WHEN** o usuário cadastra um risco padrão com nome "Atraso de Fornecedor", descrição e categoria "Cronograma"
- **THEN** o sistema armazena o risco padrão disponível para reutilização

#### Scenario: Nome de risco padrão duplicado
- **WHEN** o usuário tenta criar um risco padrão com nome já existente
- **THEN** o sistema rejeita com erro de unicidade

### Requirement: Herança de risco padrão ao criar risco de projeto
O sistema SHALL permitir que um risco de projeto referencie um risco padrão, herdando sua descrição base, impactos de governança e gatilhos comuns.

#### Scenario: Criar risco a partir de padrão
- **WHEN** o usuário seleciona um risco padrão ao criar um novo risco de projeto
- **THEN** o sistema preenche automaticamente descrição, categoria e gatilhos a partir do padrão

#### Scenario: Risco herdado mantém ID independente
- **WHEN** dois projetos criam riscos a partir do mesmo risco padrão
- **THEN** cada risco possui ID de transação independente mas referencia o mesmo `id_risco_padrao`

### Requirement: Risco padrão é opcional
O sistema SHALL permitir criar riscos sem vinculação a nenhum risco padrão.

#### Scenario: Criar risco sem padrão
- **WHEN** o usuário cria um risco sem selecionar risco padrão
- **THEN** o campo `id_risco_padrao` é NULL e o risco é totalmente independente
