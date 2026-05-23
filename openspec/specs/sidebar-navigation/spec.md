## ADDED Requirements

### Requirement: Sidebar navigation menu
O sistema SHALL exibir um menu lateral de navegação fixo à esquerda da tela, visível em todas as páginas autenticadas (Cockpit e Detalhe de Risco), contendo links para as seções do aplicativo com ícones e rótulos textuais.

#### Scenario: Sidebar visível em página autenticada
- **WHEN** usuário está autenticado e acessa qualquer página protegida (`/` ou `/risco/:id`)
- **THEN** o menu lateral é exibido fixo à esquerda da tela, com altura total da viewport

#### Scenario: Sidebar ausente na página de login
- **WHEN** usuário está na página de login (`/login`)
- **THEN** o menu lateral NÃO é exibido

### Requirement: Sidebar collapse toggle
O sistema SHALL permitir que o usuário expanda e recolha o menu lateral através de um botão de toggle, alternando entre os estados expandido (largura ~224px) e recolhido (largura ~64px).

#### Scenario: Usuário recolhe a sidebar
- **WHEN** usuário clica no botão de toggle (chevron/hamburger) no topo da sidebar enquanto ela está expandida
- **THEN** a sidebar transiciona para largura reduzida (~64px), exibindo apenas ícones sem rótulos textuais
- **AND** o conteúdo principal expande para ocupar o espaço liberado

#### Scenario: Usuário expande a sidebar
- **WHEN** usuário clica no botão de toggle enquanto a sidebar está recolhida
- **THEN** a sidebar transiciona para largura completa (~224px), exibindo ícones e rótulos textuais
- **AND** o conteúdo principal se ajusta à nova largura

### Requirement: Active route highlighting
O sistema SHALL destacar visualmente o item de menu correspondente à rota atualmente ativa, utilizando cor de fundo e texto diferenciados.

#### Scenario: Item ativo é destacado
- **WHEN** usuário está na página Cockpit (`/`)
- **THEN** o item "Cockpit" na sidebar exibe fundo destacado (ex: `bg-indigo-50` claro / `dark:bg-indigo-900/30` escuro) e texto em cor indigo
- **AND** os demais itens permanecem com estilo neutro

#### Scenario: Destaque muda ao navegar
- **WHEN** usuário navega para `/risco/:id`
- **THEN** o item "Riscos" na sidebar passa a exibir o destaque de rota ativa e o item "Cockpit" volta ao estilo neutro

### Requirement: Navigation links
O sistema SHALL prover links de navegação na sidebar para as páginas existentes do aplicativo, utilizando `react-router-dom` (`<Link>` ou `useNavigate`) para transição sem recarregamento completo da página.

#### Scenario: Clique em link navega para a página
- **WHEN** usuário clica no item "Cockpit" na sidebar
- **THEN** o sistema navega para `/` sem recarregamento completo da página

#### Scenario: Clique em link durante edição de risco
- **WHEN** usuário está editando um risco em `/risco/1` e clica em "Cockpit" na sidebar
- **THEN** o sistema navega para `/` (dados não salvos são perdidos — comportamento esperado sem confirmação nesta fase)

### Requirement: SVG inline icons
O sistema SHALL utilizar ícones SVG inline simples (sem dependências externas) para cada item do menu lateral, com cor controlada por `currentColor` para herdar a cor do texto do item.

#### Scenario: Ícones visíveis em ambos os temas
- **WHEN** sidebar está renderizada em modo claro
- **THEN** os ícones SVG são visíveis com cor herdada do texto do item de menu
- **AND** quando em modo escuro, os ícones permanecem visíveis e contrastam adequadamente

### Requirement: Sidebar brand header
O sistema SHALL exibir o nome "Riskfy" e o subtítulo "Gestão de Riscos PMI" no topo da sidebar quando expandida, e apenas a inicial ou ícone quando recolhida.

#### Scenario: Brand visível com sidebar expandida
- **WHEN** sidebar está expandida
- **THEN** o topo exibe "Riskfy" em destaque e "Gestão de Riscos PMI" como subtítulo

#### Scenario: Brand reduzido com sidebar recolhida
- **WHEN** sidebar está recolhida
- **THEN** o topo exibe apenas um ícone ou inicial representativa da marca