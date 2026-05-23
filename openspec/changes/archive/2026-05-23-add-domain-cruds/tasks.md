## 1. Banco de Dados — Novas Tabelas de Domínio

- [x] 1.1 Adicionar migration para 6 tabelas: `tb_situacoes`, `tb_analises`, `tb_estrategias`, `tb_escopos`, `tb_fontes`, `tb_categorias` com estrutura (id INTEGER PK AUTOINCREMENT, nome TEXT UNIQUE NOT NULL)
- [x] 1.2 Adicionar seeds com valores padrão: Situações (6 itens), Análise (3 itens), Estratégia (7 itens), Escopo (4 itens), Fonte (5 itens), Categoria (4 itens)

## 2. API REST — Endpoints de Domínio

- [x] 2.1 Criar módulo `src/api/situacoes.ts` com endpoints GET/POST/PUT/DELETE
- [x] 2.2 Criar módulo `src/api/analises.ts` com endpoints GET/POST/PUT/DELETE
- [x] 2.3 Criar módulo `src/api/estrategias.ts` com endpoints GET/POST/PUT/DELETE
- [x] 2.4 Criar módulo `src/api/escopos.ts` com endpoints GET/POST/PUT/DELETE
- [x] 2.5 Criar módulo `src/api/fontes.ts` com endpoints GET/POST/PUT/DELETE
- [x] 2.6 Criar módulo `src/api/categorias.ts` com endpoints GET/POST/PUT/DELETE
- [x] 2.7 Registrar os 6 novos módulos no router `src/api/router.ts`

## 3. Frontend — Componente Genérico de CRUD

- [x] 3.1 Criar componente reutilizável `DomainCrudPage` com props `title`, `endpoint`, `fields` renderizando lista + formulário inline de adicionar/editar/excluir
- [x] 3.2 Criar página `SituacoesPage` usando DomainCrudPage
- [x] 3.3 Criar página `AnalisesPage` usando DomainCrudPage
- [x] 3.4 Criar página `EstrategiasPage` usando DomainCrudPage
- [x] 3.5 Criar página `EscoposPage` usando DomainCrudPage
- [x] 3.6 Criar página `FontesPage` usando DomainCrudPage
- [x] 3.7 Criar página `CategoriasPage` usando DomainCrudPage
- [x] 3.8 Criar página `UnidadesPage` usando DomainCrudPage
- [x] 3.9 Criar página `GerentesPage` (adapta DomainCrudPage para campo extra: email)
- [x] 3.10 Criar página `ProjetosPage` com formulário específico incluindo dropdowns de Unidade, Área, Divisão e Gerente

## 4. Sidebar — Seção Cadastros

- [x] 4.1 Adicionar seção "Cadastros" na sidebar com toggle expandir/recolher
- [x] 4.2 Adicionar links para as 9 páginas de domínio dentro da seção
- [x] 4.3 Persistir estado de expandir/recolher da seção no localStorage

## 5. Integração — RiskDetailPage

- [x] 5.1 Substituir arrays hardcoded SITUACOES, ANALISES, ESTRATEGIAS, ESCOPOS, FONTES, CATEGORIAS por chamadas fetch à API
- [x] 5.2 Garantir fallback para valores padrão durante carregamento da API
- [x] 5.3 Validar que dropdowns exibem os valores do banco após cadastros serem alterados

## 6. Rotas e Navegação

- [x] 6.1 Adicionar rotas no React Router para todas as 9 páginas de cadastro sob `/cadastros/*`
- [x] 6.2 Aplicar AuthGuard nas novas rotas

## 7. Polimento

- [x] 7.1 Adicionar transições e estados de loading/empty/error nas páginas de cadastro
- [x] 7.2 Validar fluxo completo: criar valor via cadastro → dropdown do risco reflete novo valor → criar risco com novo valor