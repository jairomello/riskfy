## ADDED Requirements

### Requirement: Filtros hierárquicos em cascata
O sistema SHALL exibir 4 dropdowns conectados (Unidade, Área, Divisão, Projeto) na barra superior do Cockpit, onde a seleção de um nível filtra as opções dos níveis subsequentes.

#### Scenario: Selecionar unidade filtra áreas e projetos
- **WHEN** o usuário seleciona a Unidade "Porto Alegre"
- **THEN** o dropdown de Áreas exibe apenas áreas vinculadas a projetos daquela unidade e o dropdown de Projetos lista apenas projetos daquela unidade

#### Scenario: Limpar seleção de unidade
- **WHEN** o usuário limpa a seleção de Unidade
- **THEN** todos os dropdowns subsequentes voltam a exibir todas as opções disponíveis

### Requirement: Visão consolidada corporativa
O sistema SHALL exibir todos os riscos de todos os projetos quando nenhum filtro de escopo estiver selecionado.

#### Scenario: Sem filtros selecionados
- **WHEN** nenhum dropdown de escopo possui valor selecionado
- **THEN** a tabela de riscos exibe todos os registros de todos os projetos

### Requirement: Atualização reativa da listagem
O sistema SHALL atualizar a tabela de riscos imediatamente quando qualquer dropdown de escopo sofrer alteração (evento onChange).

#### Scenario: Alterar projeto atualiza tabela
- **WHEN** o usuário seleciona o Projeto "111 - Manhattan"
- **THEN** a tabela de riscos exibe apenas os riscos associados àquele projeto sem necessidade de ação adicional

### Requirement: Escopo cascata com agregação hierárquica
O sistema SHALL agregar riscos de todos os níveis inferiores quando um nível superior for selecionado (ex: selecionar Unidade exibe riscos de todas as Áreas, Divisões e Projetos vinculados).

#### Scenario: Unidade agrega riscos de todos os projetos filhos
- **WHEN** o usuário seleciona a Unidade "Porto Alegre" que possui 3 projetos
- **THEN** a tabela exibe riscos de todos os 3 projetos de forma consolidada

### Requirement: Campo de filtro por gerente
O sistema SHALL oferecer um campo de texto livre para filtrar riscos pelo nome do gerente do projeto.

#### Scenario: Filtrar por nome de gerente
- **WHEN** o usuário digita "Silva" no campo de gerente
- **THEN** a tabela exibe apenas riscos de projetos cujo gerente contém "Silva" no nome
