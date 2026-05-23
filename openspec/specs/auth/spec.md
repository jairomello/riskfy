## ADDED Requirements

### Requirement: Tela de login com credenciais fixas
O sistema SHALL exibir uma tela de login centralizada com campos de usuário e senha, validando contra as constantes `user === 'admin' && password === 'admin'`.

#### Scenario: Login com credenciais corretas
- **WHEN** o usuário informa username "admin" e password "admin"
- **THEN** o sistema armazena flag de autenticação no localStorage e redireciona para o Cockpit

#### Scenario: Login com credenciais incorretas
- **WHEN** o usuário informa username ou password diferente de "admin"
- **THEN** o sistema exibe mensagem de erro e não redireciona

### Requirement: Sessão persistente via localStorage
O sistema SHALL verificar a flag de autenticação no localStorage ao carregar e redirecionar usuários autenticados diretamente ao Cockpit.

#### Scenario: Usuário já autenticado acessa a aplicação
- **WHEN** o localStorage contém a flag de autenticação e o usuário abre a aplicação
- **THEN** o sistema redireciona para o Cockpit sem exibir a tela de login

#### Scenario: Usuário não autenticado acessa a aplicação
- **WHEN** o localStorage não contém a flag de autenticação
- **THEN** o sistema exibe a tela de login

### Requirement: Logout
O sistema SHALL permitir que o usuário encerre a sessão, removendo a flag do localStorage.

#### Scenario: Usuário faz logout
- **WHEN** o usuário clica no botão de logout
- **THEN** o sistema remove a flag do localStorage e redireciona para a tela de login
