## Why

O Riskfy atualmente tem toda a interface em português hardcoded nos componentes, sem suporte a outros idiomas. Para atender usuários de diferentes regiões, o sistema precisa oferecer troca de idioma com persistência da escolha, similar ao que já existe para tema dark/light.

## What Changes

- Criar arquivos de tradução para 3 idiomas: Português (pt), Inglês (en), Espanhol (es)
- Implementar `LocaleContext` (Context API) com hook `useLocale()` fornecendo `t(key)`, `locale` e `setLocale`
- Persistir idioma selecionado no localStorage (chave `riskfy_locale`)
- Adicionar seletor de idioma no header ao lado dos botões de tema e logout
- Substituir todos os textos hardcoded da interface por chamadas `t('key')`
- Detectar idioma do navegador como fallback inicial (`navigator.language`)

## Capabilities

### New Capabilities
- `i18n`: Suporte multi-idioma com 3 línguas (pt, en, es), seletor no header e persistência via localStorage

### Modified Capabilities
- `auth`: Traduzir textos da tela de login e botão de logout
- `risk-management`: Traduzir formulário de cadastro de risco e dropdowns
- `scope-navigation`: Traduzir labels dos filtros de escopo e barra de ações
- `risk-matrix`: Traduzir labels da matriz 5x5 e tooltips
- `domain-cruds`: Traduzir labels das páginas de cadastro e sidebar

## Impact

- **Frontend**: ~30 arquivos afetados para substituir textos hardcoded por `t()` — mudança puramente textual, sem alteração de lógica
- **Novos arquivos**: `src/i18n/pt.ts`, `src/i18n/en.ts`, `src/i18n/es.ts`, `src/i18n/index.ts`, `src/shared/contexts/LocaleContext.tsx`
- **Sem dependências externas**: Implementação zero-dependency com Context API + objetos de tradução
