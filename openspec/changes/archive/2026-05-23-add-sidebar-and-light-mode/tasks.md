## 1. Sidebar Component

- [x] 1.1 Criar ícones SVG inline (HomeIcon, AlertTriangleIcon, ChevronLeftIcon, ChevronRightIcon) em `src/shared/components/Sidebar.tsx` como funções helper internas
- [x] 1.2 Criar componente `Sidebar.tsx` em `src/shared/components/` com estado collapse (`useState`), toggle button, brand header, e lista de links de navegação
- [x] 1.3 Implementar destaque de rota ativa usando `useLocation()` + `<Link>` do react-router-dom
- [x] 1.4 Aplicar estilos de sidebar para ambos os temas (base = claro, `dark:` = escuro) com transição `transition-all duration-200`
- [x] 1.5 Persistir estado de collapse no `localStorage` (key: `riskfy_sidebar_collapsed`)

## 2. Layout Restructure

- [x] 2.1 Reestruturar `AppLayout.tsx`: layout flexbox com `<Sidebar />` fixo à esquerda + área de conteúdo com margem dinâmica (`ml-16` recolhido / `ml-56` expandido)
- [x] 2.2 Mover toggle de tema e botão "Sair" do header antigo para um header reduzido dentro da área de conteúdo
- [x] 2.3 Remover `<ScopeProvider>` de dentro das rotas individuais e movê-lo para o `AppLayout` (evitar re-mount ao navegar)

## 3. HTML Base Styles

- [x] 3.1 Atualizar `index.html`: `<body class="bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100">`
- [x] 3.2 Remover `class="dark"` fixo do `<html>` (o ThemeContext gerencia dinamicamente)

## 4. Light Mode — Login Page

- [x] 4.1 Adicionar variantes `dark:` em `LoginPage.tsx`: background do container, card, inputs, labels, botão

## 5. Light Mode — Cockpit Page & Components

- [x] 5.1 Adicionar variantes `dark:` em `CockpitPage.tsx`: background, botões Incluir/Editar
- [x] 5.2 Adicionar variantes `dark:` em `ScopeHeader.tsx`: selects, labels, background
- [x] 5.3 Adicionar variantes `dark:` em `RiskTable.tsx`: tabela (thead, tbody, bordas, hover), paginação, células
- [x] 5.4 Adicionar variantes `dark:` em `TrendChart.tsx`: background do card, eixos, textos do gráfico
- [x] 5.5 Verificar `RiskMatrix.tsx`: se usa classes condicionais baseadas em score (verde/amarelo/laranja/vermelho), garantir que funcionem em ambos os temas

## 6. Light Mode — Risk Detail Page

- [x] 6.1 Adicionar variantes `dark:` em `RiskDetailPage.tsx`: todos os inputs, selects, textareas, labels, cards de seção, botões de ação

## 7. Verification

- [x] 7.1 Rodar `bun run dev` e verificar visualmente: sidebar expandida/recolhida, navegação entre páginas, toggle de tema em cada página
- [x] 7.2 Verificar contraste e legibilidade em todos os componentes no tema claro
- [x] 7.3 Verificar que o tema escuro permanece idêntico ao original (sem regressão visual)
- [x] 7.4 Verificar que `RiskMatrix` mantém cores corretas (verde/amarelo/laranja/vermelho) em ambos os temas
