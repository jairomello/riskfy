## Why

O aplicativo atualmente opera com apenas a paleta escura (dark mode), apesar de já existir um `ThemeContext` com toggle claro/escuro. Isso impossibilita o uso do app em ambientes muito iluminados. Além disso, a navegação entre páginas é limitada a um botão "Voltar" e à tabela de riscos, sem nenhum menu lateral que permita acesso rápido às diferentes seções. Essas duas limitações prejudicam a usabilidade e a experiência do usuário, especialmente conforme o app cresce com novas funcionalidades.

## What Changes

- **Modo claro**: Implementar estilos completos para o tema claro em todos os componentes, aproveitando o `ThemeContext` já existente (toggle via classe `dark` no `<html>`). O tema escuro permanece como padrão inicial, com transição suave entre os modos.
- **Menu lateral (sidebar)**: Adicionar uma barra lateral de navegação colapsável com links para as páginas do app (Cockpit, Detalhe de Risco, etc.), ícones para cada item, e estado ativo visual indicando a página corrente.
- **Ajuste de layout**: Substituir o header superior estático por um layout com sidebar fixa à esquerda e área de conteúdo principal à direita, com header reduzido integrado ao topo da área de conteúdo.

## Capabilities

### New Capabilities

- `light-mode-styles`: Estilos completos em tema claro para todos os componentes existentes do app, usando as variantes `dark:` do Tailwind para alternar automaticamente entre temas claro e escuro conforme o `ThemeContext`.
- `sidebar-navigation`: Menu lateral de navegação colapsável com ícones, links para as páginas do app, destaque da rota ativa, e integração com React Router.

### Modified Capabilities

<!-- Nenhuma especificação existente é alterada em requisitos. Apenas adições visuais/de layout. -->

## Impact

- **Componentes afetados**: `AppLayout.tsx` (reestruturação completa para sidebar), todos os componentes de página e componentes compartilhados (adição de classes `dark:` para modo claro).
- **Contextos**: `ThemeContext.tsx` (já existente, sem alterações necessárias).
- **Dependências**: Nenhuma nova dependência externa — ícones serão implementados com SVG inline ou emojis/símbolos (seguindo o padrão atual do projeto que não usa bibliotecas de ícones).
- **Rotas**: Sem alterações nas rotas existentes. Sidebar apenas referencia as rotas já definidas em `App.tsx`.