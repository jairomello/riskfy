## 1. Core — Context API e Infraestrutura de i18n

- [x] 1.1 Criar `LocaleContext` em `src/shared/contexts/LocaleContext.tsx` com suporte a pt/en/es, localStorage (`riskfy_locale`) e detecção de idioma do navegador
- [x] 1.2 Adicionar `LocaleProvider` ao App.tsx (abaixo de ThemeProvider)

## 2. Arquivos de Tradução

- [x] 2.1 Criar `src/i18n/pt.ts` com ~100 chaves em português
- [x] 2.2 Criar `src/i18n/en.ts` com traduções em inglês
- [x] 2.3 Criar `src/i18n/es.ts` com traduções em espanhol

## 3． Seletor de Idioma no Header

- [x] 3.1 Adicionar dropdown de idiomas no header do AppLayout (ao lado do botão de tema)
- [x] 3.2 Estilizar dropdown com texto compacto (PT/EN/ES) e dark mode

## 4. Tradução dos Componentes da Interface

- [x] 4.1 Traduzir `LoginPage`: usuário, senha, botão Entrar, mensagem de erro
- [x] 4.2 Traduzir `AppLayout` header: Rótulos dos botões e dropdowns
- [x] 4.3 Traduzir `Sidebar`: Itens de navegação Cockpit/Riscos/Cadastros (namespaces)
- [x] 4.4 Traduzir `ScopeHeader` labels: dropdowns e placeholder de busca
- [x] 4.5 Traduzir `CockpitPage` ações: botões Incluir/Abrir/Excluir, Limpar Filtro
- [x] 4.6 Traduzir `RiskTable` colunas: Unidade, Projeto, Gerente, Risco, Situação, Criticidade
- [x] 4.7 Traduzir `RiskMatrix` labels: eixos e títulos
- [x] 4.8 Traduzir `TrendChart` título e eixo
- [x] 4.9 Traduzir `DomainCrudPage`: título, labels, botões, placeholders, mensagens vazias
- [x] 4.10 Traduzir `RiskDetailPage` completa: labels, campos, dropdowns, botões, validações

## 5. Validação e Polimento

- [x] 5.1 Testar troca de idioma em tempo real em todas as telas
- [x] 5.2 Verificar persistência do idioma após refresh e logout/login