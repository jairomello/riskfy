## ADDED Requirements

### Requirement: Matriz 5x5 de Probabilidade x Impacto
O sistema SHALL renderizar uma matriz visual 5x5 com eixos de Probabilidade (linhas) e Impacto (colunas), cada célula exibindo a contagem de riscos ativos naquele cruzamento.

#### Scenario: Matriz computa contagem correta
- **WHEN** existem 3 riscos com Probabilidade "Alta" e Impacto "Alto"
- **THEN** a célula correspondente (Alta x Alto) exibe o número 3

#### Scenario: Matriz com todos os quadrantes populados
- **WHEN** riscos estão distribuídos em diferentes combinações de probabilidade e impacto
- **THEN** cada célula exibe a contagem exata calculada via redução do array de riscos

### Requirement: Filtragem por clique no quadrante da matriz
O sistema SHALL filtrar a tabela de listagem ao clicar em uma célula da matriz, exibindo apenas os riscos daquele quadrante.

#### Scenario: Clicar no quadrante Alta x Alto
- **WHEN** o usuário clica na célula correspondente a Probabilidade Alta e Impacto Alto
- **THEN** a tabela ao lado exibe apenas os riscos com probabilidade "Alta" e impacto "Alto"

#### Scenario: Desfazer filtro da matriz
- **WHEN** o usuário clica novamente na mesma célula ativa ou em um botão de limpar filtro
- **THEN** a tabela volta a exibir todos os riscos do escopo atual

### Requirement: Cores semafóricas na matriz
O sistema SHALL aplicar cores visuais às células da matriz baseadas na severidade: verde para baixo risco, amarelo para médio, vermelho para alto/crítico.

#### Scenario: Célula de baixo risco
- **WHEN** a célula corresponde a Probabilidade "Muito Baixa" e Impacto "Muito Baixo"
- **THEN** a célula é renderizada com cor verde

#### Scenario: Célula de risco crítico
- **WHEN** a célula corresponde a Probabilidade "Muito Alta" e Impacto "Muito Alto"
- **THEN** a célula é renderizada com cor vermelha

### Requirement: Gráfico de linha de tendência de risco
O sistema SHALL renderizar um gráfico SVG estático exibindo a variação do índice agregado de risco do projeto ao longo dos últimos meses.

#### Scenario: Exibir tendência mensal
- **WHEN** existem dados históricos de riscos dos últimos 6 meses
- **THEN** o gráfico renderiza uma linha conectando os pontos mensais do índice agregado
