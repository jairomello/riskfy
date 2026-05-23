## ADDED Requirements

### Requirement: Light mode color scheme
O sistema SHALL aplicar automaticamente o tema claro a todos os componentes quando a classe `dark` NÃO estiver presente no elemento `<html>`. O tema claro utiliza paleta Slate do Tailwind com fundo claro (`bg-slate-50`/`bg-white`) e texto escuro (`text-slate-900`/`text-slate-600`).

#### Scenario: Aplicação carrega com tema claro salvo
- **WHEN** o usuário já selecionou tema claro anteriormente (localStorage `riskfy_theme = "light"`)
- **THEN** o `<html>` NÃO possui a classe `dark` e todos os componentes renderizam com cores do tema claro (fundos brancos/cinza-claro, texto escuro)

#### Scenario: Aplicação carrega com tema escuro (padrão)
- **WHEN** primeira visita ou localStorage `riskfy_theme != "light"`
- **THEN** o `<html>` possui a classe `dark` e todos os componentes renderizam com cores do tema escuro

### Requirement: Theme toggle transition
O sistema SHALL realizar transição suave de cores ao alternar entre temas claro e escuro, sem flash de conteúdo não estilizado (FOUC).

#### Scenario: Usuário alterna de escuro para claro
- **WHEN** usuário clica no botão de alternância de tema
- **THEN** a classe `dark` é removida do `<html>` e as cores transitam suavemente para o tema claro em todos os componentes visíveis

#### Scenario: Usuário alterna de claro para escuro
- **WHEN** usuário clica no botão de alternância de tema enquanto está em modo claro
- **THEN** a classe `dark` é adicionada ao `<html>` e as cores transitam suavemente para o tema escuro

### Requirement: Component coverage for light mode
Todos os componentes visuais do sistema SHALL possuir estilos completos para o tema claro, incluindo: páginas (Login, Cockpit, Detalhe de Risco), componentes compartilhados (AppLayout, ScopeHeader, RiskTable, RiskMatrix, TrendChart), e elementos de formulário (inputs, selects, textareas, botões).

#### Scenario: Todos os componentes renderizam corretamente em tema claro
- **WHEN** o tema claro está ativo
- **THEN** nenhum componente apresenta texto ilegível, fundo ausente, ou contraste insuficiente
- **AND** inputs e selects possuem bordas visíveis e texto legível
- **AND** botões de ação mantêm distinção visual (primário, secundário, perigo)
- **AND** a matriz de risco mantém a codificação de cores (verde, amarelo, laranja, vermelho)

### Requirement: HTML base styles
O sistema SHALL definir estilos base no `index.html` que funcionem para ambos os temas, sem forçar `bg-slate-900` como cor padrão fixa.

#### Scenario: Corpo da página se adapta ao tema
- **WHEN** o tema claro está ativo
- **THEN** o `<body>` renderiza com fundo claro e texto escuro
- **AND** quando o tema escuro está ativo, o `<body>` renderiza com fundo escuro e texto claro