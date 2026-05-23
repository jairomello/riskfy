## Context

O Riskfy é uma SPA React + Bun com SQLite, usando Context API para estado global (AuthContext, ThemeContext, ScopeContext). Toda a interface está em português hardcoded. O pattern de persistência via localStorage já existe para tema (`riskfy_theme`) e sidebar (`riskfy_sidebar_collapsed`, `riskfy_cadastros_open`). Não há dependências externas além de React, React Router e Tailwind.

## Goals / Non-Goals

**Goals:**
- 3 idiomas: Português (pt), Inglês (en), Espanhol (es)
- Seletor de idioma no header com ícones de bandeira ou código do idioma
- Persistência no localStorage (`riskfy_locale`)
- Detecção automática do idioma do navegador como fallback inicial
- Tradução de todos os textos visíveis da interface
- API simples: `t('chave')` retorna string traduzida

**Non-Goals:**
- Tradução de dados do banco (valores de domínio, nomes de risco etc.) — são dados do usuário
- i18n de datas e números (Intl API nativa é suficiente quando necessário)
- Lazy loading de traduções (arquivos são pequenos, ~100 chaves cada)
- Suporte a pluralização complexa ou interpolação avançada
- Biblioteca externa (i18next, react-intl)

## Decisions

### 1. Zero-dependency com Context API + objetos de tradução
**Decisão**: Implementar `LocaleContext` seguindo o padrão do `ThemeContext`, com um mapa de traduções por idioma em arquivos TypeScript separados (`src/i18n/pt.ts`, `en.ts`, `es.ts`). A função `t(key)` faz lookup simples no objeto.
**Alternativas**: i18next + react-i18next (overkill para ~100 chaves), next-intl (requer Next.js).
**Rationale**: Consistência com o padrão ThemeContext já existente. Zero dependências novas. Volume de traduções é pequeno (~100 chaves por idioma). Lookup por chave é trivial e performático.

### 2. Estrutura de chaves plana com namespace via ponto
**Decisão**: Chaves no formato `namespace.label` (ex: `auth.username`, `risk.priority`). O `t()` aceita key string e faz split por `.` para navegar no objeto aninhado. Se a chave não existir, retorna a própria chave como fallback.
**Alternativas**: Chaves planas sem namespace. JSON com nesting profundo. ICU MessageFormat.
**Rationale**: Namespace por domínio mantém organização. Split por ponto é simples e sem dependências. Fallback para a chave evita crashes e facilita identificar traduções faltantes.

### 3. Seletor de idioma como dropdown no header
**Decisão**: Botão dropdown no header (ao lado do toggle de tema) mostrando o código do idioma atual (PT/EN/ES) ou ícone de globo. Ao clicar, expande lista com os 3 idiomas disponíveis.
**Alternativas**: Select nativo. Flags de países. Toggle sequencial.
**Rationale**: Dropdown é compacto e escalável para mais idiomas. Códigos de idioma são neutros (evita controvérsia de bandeiras). Segue o padrão visual dos botões do header.

### 4. Detecção de idioma do navegador como fallback
**Decisão**: Na inicialização, se não houver valor no localStorage, usar `navigator.language` (primeiros 2 caracteres) para detectar pt/en/es. Se o idioma do navegador não for suportado, default para `pt`.
**Alternativas**: Sempre default pt. Usar Accept-Language header do servidor.
**Rationale**: Melhor UX para usuários que já têm o navegador configurado. Zero custo adicional.

## Risks / Trade-offs

- **[Chaves faltantes]** → Se uma chave não existir nas traduções, `t()` retorna a própria chave como fallback. Mitigação: Visível na UI, fácil de identificar e corrigir. Não quebra a aplicação.
- **[Dados do banco não traduzidos]** → Valores como "Identificado", "Alta", "Mitigar" continuam em português pois são dados. Mitigação: Documentar que apenas a interface é traduzida. Dados de domínio são inseridos pelo usuário no idioma que preferir.
- **[Todas as traduções carregadas de uma vez]** → ~300 linhas de TypeScript no bundle. Mitigação: Volume insignificante (~5KB gzip). Código morto é eliminado pelo bundler se não referenciado.
