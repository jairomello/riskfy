## Context

O Riskfy utiliza Tailwind CSS com `darkMode: "class"` e já possui um `ThemeContext` que alterna a classe `dark` no elemento `<html>`. O tema escuro está implementado em todos os componentes com classes fixas (ex: `bg-slate-900`, `text-slate-100`), mas o tema claro nunca foi estilizado. Não há menu lateral — a navegação se dá exclusivamente pela tabela de riscos e botão "Voltar", com o `AppLayout` fornecendo apenas um header superior simples.

### Restrições
- Sem novas dependências externas (seguindo o padrão do projeto que não usa bibliotecas de ícones nem UI kits)
- Tailwind já configurado com `darkMode: "class"` — usar prefixo `dark:` para alternância
- Manter compatibilidade com as rotas existentes (`/`, `/risco/:id`, `/login`)
- O `ThemeContext` NÃO deve ser alterado — já funciona corretamente

## Goals / Non-Goals

**Goals:**
- Todos os componentes existentes renderizam corretamente nos temas claro e escuro
- Transição visual suave entre temas (sem flash de estilos incorretos)
- Menu lateral colapsável com links de navegação, ícones, e destaque da rota ativa
- Layout responsivo: sidebar fixa à esquerda, conteúdo principal com scroll à direita
- Header reduzido e integrado ao layout com sidebar

**Non-Goals:**
- NÃO adicionar bibliotecas de ícones (usar SVG inline)
- NÃO alterar rotas, lógica de negócio ou backend
- NÃO implementar responsividade mobile (menu hamburger) — manter desktop-first
- NÃO alterar o `ThemeContext` ou a lógica de persistência de tema
- NÃO adicionar novas páginas ou funcionalidades além da sidebar

## Decisions

### 1. Estratégia de estilização claro/escuro: prefixo `dark:` do Tailwind

**Decisão**: Adicionar variantes `dark:` a todas as classes de cor existentes, definindo estilos base como tema claro e sobrescrevendo com `dark:` para o tema escuro.

**Alternativa considerada**: Manter classes escuras como base e adicionar classes condicionais via `dark:` para o claro. Rejeitada porque o Tailwind espera que o tema base (sem prefixo) seja o modo claro quando `darkMode: "class"` está ativo, e o comportamento padrão é mais idiomático.

**Mapeamento de cores** (tema claro base, tema escuro via `dark:`):

| Elemento | Claro (base) | Escuro (`dark:`) |
|---|---|---|
| Fundo da página | `bg-slate-50` | `dark:bg-slate-900` |
| Cards/painéis | `bg-white` | `dark:bg-slate-800` |
| Bordas | `border-slate-200` | `dark:border-slate-700` |
| Inputs | `bg-white border-slate-300` | `dark:bg-slate-700 dark:border-slate-600` |
| Texto principal | `text-slate-900` | `dark:text-slate-100` |
| Texto secundário | `text-slate-600` | `dark:text-slate-300` |
| Texto terciário | `text-slate-500` | `dark:text-slate-400` |
| Sidebar fundo | `bg-slate-100` | `dark:bg-slate-800` |

### 2. Sidebar: implementação com estado local e SVG inline

**Decisão**: Criar componente `Sidebar.tsx` em `src/shared/components/` com estado de collapse gerenciado via `useState` local (não global, pois o estado de collapse é preferência visual individual).

**Estrutura do componente**:
- Container fixo à esquerda (`fixed left-0 top-0 h-full`)
- Botão toggle (hamburger/chevron) no topo para expandir/recolher
- Lista de itens de navegação com ícones SVG inline
- Destaque da rota ativa via `useLocation()` do React Router
- Larguras: expandido `w-56`, recolhido `w-16`
- Transição de largura: `transition-all duration-200`

**Alternativa considerada**: Usar contexto global para estado do sidebar. Rejeitada — overengineering para um estado puramente visual.

### 3. Ícones: SVG inline simples

**Decisão**: Criar ícones como pequenos componentes SVG funcionais (ex: `HomeIcon`, `RiskIcon`), sem dependências externas.

**Alternativa considerada**: Usar emojis/unicode. Rejeitada — SVG oferece controle de tamanho, cor (via `currentColor`), e aparência mais profissional.

### 4. Layout: flexbox com sidebar fixa

**Decisão**: Reestruturar `AppLayout` para usar flexbox row: sidebar fixa à esquerda + área de conteúdo com `ml-16` ou `ml-56` (dependendo do estado de collapse) + header reduzido no topo do conteúdo.

**Estrutura do AppLayout**:
```
<div className="flex min-h-screen">
  <Sidebar />                         ← fixo, altura total
  <div className="flex-1 ml-...">     ← margem esquerda dinâmica
    <header>...</header>              ← header reduzido (só toggle tema + logout)
    <main>...</main>                  ← conteúdo das rotas
  </div>
</div>
```

**Alternativa considerada**: CSS Grid. Rejeitada — flexbox é suficiente e mais simples para este layout de duas colunas.

## Risks / Trade-offs

- **Risco**: Esquecer variantes `dark:` em algum componente → **Mitigação**: revisão sistemática de cada arquivo `.tsx` listado nas tasks, teste visual em ambos os temas
- **Risco**: Sidebar colapsada pode esconder informações importantes → **Mitigação**: ícones permanecem visíveis no modo colapsado; tooltip pode ser adicionado futuramente
- **Risco**: Margem dinâmica (`ml-16`/`ml-56`) pode causar layout shift → **Mitigação**: transição suave com `transition-all` no conteúdo principal
- **Trade-off**: Sem responsividade mobile neste momento → Aceitável dado que o app é desktop-first e o PRD não menciona mobile