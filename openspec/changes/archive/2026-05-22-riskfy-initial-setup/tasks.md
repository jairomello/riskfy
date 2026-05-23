## 1. Setup e Infraestrutura Base

- [x] 1.1 Inicializar projeto Bun com `bun init` e configurar `package.json` com scripts de dev/build
- [x] 1.2 Instalar dependências: React, ReactDOM, Tailwind CSS, e plugins necessários
- [x] 1.3 Configurar Tailwind CSS com tema customizado (paleta Slate/Indigo/Rose/Amber) e modo dark/light
- [x] 1.4 Configurar bundler do Bun para build da SPA React com entry point `index.html`
- [x] 1.5 Criar estrutura de diretórios por feature: `src/features/`, `src/shared/`, `src/api/`, `src/db/`
- [x] 1.6 Implementar servidor `Bun.serve` com roteamento básico servindo SPA e prefixo `/api/`

## 2. Banco de Dados SQLite

- [x] 2.1 Criar módulo de inicialização do SQLite com `bun:sqlite` e habilitar foreign keys (`PRAGMA foreign_keys = ON`)
- [x] 2.2 Criar script de migration com todas as tabelas: `tb_unidades`, `tb_areas`, `tb_divisoes`, `tb_gerentes`, `tb_projetos`
- [x] 2.3 Criar tabela `tb_riscos_padrao` com campos de nome, descrição base e categoria sugerida
- [x] 2.4 Criar tabela `tb_riscos` com todos os campos PMI, CHECK constraints e foreign keys
- [x] 2.5 Criar tabela `tb_risco_vinculos` com tipos EAP/Tarefa/Produto e ON DELETE CASCADE
- [x] 2.6 Criar tabela `tb_risco_historico` com campos de auditoria e ON DELETE CASCADE
- [x] 2.7 Criar script de seed com dados iniciais (unidades, áreas, divisões, gerentes, projetos e riscos de exemplo)

## 3. Camada de API REST

- [x] 3.1 Implementar router HTTP com parsing de rotas, métodos, query params e body JSON
- [x] 3.2 Implementar endpoints GET/POST para `/api/unidades`
- [x] 3.3 Implementar endpoints GET/POST para `/api/areas`
- [x] 3.4 Implementar endpoints GET/POST para `/api/divisoes`
- [x] 3.5 Implementar endpoints GET/POST para `/api/gerentes`
- [x] 3.6 Implementar endpoints GET/POST para `/api/projetos` com filtros por unidade/área/divisão via query params
- [x] 3.7 Implementar CRUD completo para `/api/riscos` (GET list com filtros, GET por ID, POST, PUT, DELETE)
- [x] 3.8 Implementar endpoints GET/POST para `/api/riscos-padrao`
- [x] 3.9 Implementar endpoint GET `/api/riscos/:id/historico`
- [x] 3.10 Implementar endpoint GET/POST para `/api/riscos/:id/vinculos`
- [x] 3.11 Implementar tratamento de erros com respostas JSON e códigos HTTP apropriados (400, 404, 500)

## 4. Autenticação

- [x] 4.1 Criar componente `LoginPage` com formulário centralizado (usuário e senha) e tema Slate
- [x] 4.2 Implementar validação hardcoded `admin/admin` com armazenamento de flag no localStorage
- [x] 4.3 Criar componente `AuthGuard` que verifica localStorage e redireciona para login se não autenticado
- [x] 4.4 Implementar botão de logout que remove flag do localStorage e redireciona para login

## 5. Layout e Navegação Global

- [x] 5.1 Criar layout principal `AppLayout` com header, sidebar (se aplicável) e área de conteúdo
- [x] 5.2 Implementar toggle de tema dark/light com persistência no localStorage
- [x] 5.3 Configurar React Router com rotas: `/login`, `/` (Cockpit), `/risco/:id` (Detalhes)
- [x] 5.4 Criar Context API para estado global de escopo hierárquico (unidade/área/divisão/projeto selecionados)

## 6. Cockpit Principal — Header de Contexto e Filtros

- [x] 6.1 Criar componente `ScopeHeader` com 4 dropdowns em linha: Unidade, Área, Divisão, Projeto
- [x] 6.2 Implementar comportamento reativo em cascata: seleção de Unidade filtra opções de Área/Divisão/Projeto
- [x] 6.3 Adicionar campo de texto livre para filtro por Gerente
- [x] 6.4 Implementar barra de ações de lote: Incluir, Abrir, Excluir, Relatório, Observação, Evolução, Visibilidade, Filtros Avançados
- [x] 6.5 Conectar mudanças de filtro ao Context de escopo para atualização reativa da listagem

## 7. Cockpit Principal — Tabela de Riscos

- [x] 7.1 Criar componente `RiskTable` com colunas: Unidade, Área, Divisão, Projeto, Gerente, Código & Nome, Situação, Criticidade
- [x] 7.2 Implementar paginação dinâmica com barra de navegação (<< Prev 1 2 3 ... Next >>)
- [x] 7.3 Implementar truncamento inteligente de texto e quebras automáticas para telas ≥ 1280px
- [x] 7.4 Adicionar marcação visual de borda vermelha para riscos com data limite expirada e situação "Identificado"
- [x] 7.5 Conectar tabela ao Context de escopo para filtragem reativa dos dados
- [x] 7.6 Implementar seleção de linha para ações de lote (Abrir, Excluir)
- [x] 7.7 Implementar ação "Incluir" que navega para tela de cadastro de novo risco

## 8. Cockpit Principal — Matriz 5x5 e Painel Analítico

- [x] 8.1 Criar componente `RiskMatrix` renderizando grid 5x5 com eixos Probabilidade (linhas) e Impacto (colunas)
- [x] 8.2 Implementar cálculo de contagem por quadrante via redução do array de riscos filtrados
- [x] 8.3 Aplicar cores semafóricas às células (verde=baixo, amarelo=médio, vermelho=crítico)
- [x] 8.4 Implementar clique no quadrante para filtrar tabela de listagem (toggle: clicar novamente desfaz filtro)
- [x] 8.5 Criar componente `TrendChart` com gráfico SVG de linha de tendência do índice agregado de risco
- [x] 8.6 Montar layout do painel lateral com Matriz e Gráfico empilhados à direita da tabela

## 9. Tela de Detalhes e Cadastro de Risco

- [x] 9.1 Criar componente `RiskDetail` com formulário completo e header de estado (visualizando/editando)
- [x] 9.2 Implementar bloco organizacional readonly (Unidade, Área, Divisão, Projeto, Gerente) preenchido por contexto
- [x] 9.3 Implementar campos de identificação: Cód. Risco e Nome do Risco
- [x] 9.4 Implementar dropdown de Situação com todos os estados válidos
- [x] 9.5 Implementar áreas de texto expandido: Descrição, Contexto/Motivo, Consequências Internas, Consequências para o Cliente
- [x] 9.6 Implementar dropdowns de métricas: Escopo Afetado, Fonte, Categoria, Probabilidade, Impacto
- [x] 9.7 Implementar cálculo automático de Prioridade baseado em Probabilidade x Impacto com opção de sobrescrita manual
- [x] 9.8 Implementar dropdown de Estratégia de Tratamento com todas as opções PMI (Mitigar, Evitar, Transferir, Aceitar, Explorar, Compartilhar, Melhorar)
- [x] 9.9 Implementar dropdown de Análise Status (É Novo, Recorrente, Adormecido)
- [x] 9.10 Implementar campos financeiros: Esforço Estimado (horas) e Custo Estimado (R$)
- [x] 9.11 Implementar campo de Data Limite de Resolução com alerta visual de inadimplência
- [x] 9.12 Implementar campo de Gatilhos (texto longo)
- [x] 9.13 Implementar seção de vínculos EAP/Tarefa/Produto com adição e remoção dinâmica
- [x] 9.14 Implementar seleção opcional de Risco Padrão com auto-preenchimento de campos herdados
- [x] 9.15 Implementar botões de ação: Gravar, Editar, Excluir, Analisar, Histórico, Relatório, Propriedades
- [x] 9.16 Implementar validação de campos obrigatórios (Nome, Descrição, Probabilidade, Impacto) antes de gravar
- [x] 9.17 Implementar ordenação lógica de Tab para preenchimento sequencial acelerado

## 10. Histórico e Rastreabilidade

- [x] 10.1 Implementar registro automático de histórico ao salvar alterações em risco (probabilidade e impacto anteriores)
- [x] 10.2 Criar componente de linha do tempo exibindo entradas de histórico ordenadas cronologicamente
- [x] 10.3 Conectar componente de histórico à tela de detalhes do risco

## 11. Integração e Polimento

- [x] 11.1 Integrar todas as telas com a API REST e validar fluxos completos (listar, criar, editar, excluir)
- [x] 11.2 Validar navegação em cascata de escopo com dados reais do SQLite
- [x] 11.3 Validar matriz 5x5 com filtragem por quadrante e contagens corretas
- [x] 11.4 Validar regra de inadimplência visual (data expirada + situação Identificado = borda vermelha)
- [x] 11.5 Validar fluxo de autenticação (login, sessão persistente, logout)
- [x] 11.6 Aplicar polimento visual final: espaçamentos, tipografia Inter, ícones, transições
- [x] 11.7 Testar responsividade desktop-first em largura mínima de 1280px sem scroll lateral
