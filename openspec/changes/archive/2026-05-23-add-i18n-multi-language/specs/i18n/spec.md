## ADDED Requirements

### Requirement: Suporte a múltiplos idiomas
O sistema SHALL disponibilizar três idiomas: Português (pt), Inglês (en) e Espanhol (es), com todas as strings da interface externalizadas em arquivos de tradução e carregadas via Context API.

#### Scenario: Interface em português
- **WHEN** o usuário seleciona Português como idioma
- **THEN** todos os textos da interface são exibidos em português

#### Scenario: Interface em inglês
- **WHEN** o usuário seleciona English como idioma
- **THEN** todos os textos da interface são exibidos em inglês

#### Scenario: Interface em espanhol
- **WHEN** o usuário seleciona Español como idioma
- **THEN** todos os textos da interface são exibidos em espanhol

### Requirement: Seletor de idioma no header
O sistema SHALL exibir um seletor de idioma no header da aplicação, ao lado dos botões de tema e logout, permitindo alternar entre os três idiomas disponíveis.

#### Scenario: Alterar idioma via seletor
- **WHEN** o usuário clica no seletor de idioma e escolhe "English"
- **THEN** a interface é imediatamente traduzida para inglês sem recarregar a página

#### Scenario: Indicador visual do idioma atual
- **WHEN** a interface está em português
- **THEN** o seletor de idioma exibe "PT" como código do idioma ativo

### Requirement: Persistência do idioma no localStorage
O sistema SHALL armazenar o idioma selecionado no localStorage sob a chave `riskfy_locale` e restaurá-lo ao carregar a aplicação.

#### Scenario: Idioma persistido entre sessões
- **WHEN** o usuário seleciona Espanhol, fecha o navegador e retorna
- **THEN** a interface carrega automaticamente em espanhol

#### Scenario: Primeiro acesso sem preferência salva
- **WHEN** um novo usuário acessa a aplicação sem valor em localStorage
- **THEN** o sistema detecta o idioma do navegador; se for pt, en ou es, usa-o; caso contrário, usa Português como padrão

### Requirement: Tradução de todos os textos da interface
O sistema SHALL traduzir todos os labels, botões, placeholders, mensagens de erro e tooltips visíveis na interface, incluindo login, cockpit, formulário de risco, sidebar, páginas de cadastro e matriz 5x5.

#### Scenario: Texto de botão traduzido
- **WHEN** o idioma é Inglês e o usuário está na tela de login
- **THEN** o botão de submit exibe "Sign in" em vez de "Entrar"

#### Scenario: Label de formulário traduzido
- **WHEN** o idioma é Espanhol e o usuário está no formulário de risco
- **THEN** o campo de nome do risco exibe "Nombre del Riesgo" como label
