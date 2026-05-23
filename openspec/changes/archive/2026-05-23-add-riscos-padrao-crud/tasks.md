## 1. Banco de Dados

- [ ] 1.1 Expandir `tb_riscos_padrao` adicionando colunas: descricao_risco, contexto_motivo, consequencias_internas, consequencias_cliente, escopo_afetado, fonte_risco, categoria_risco, probabilidade, impacto, prioridade, estrategia_tratamento, esforco_estimado, custo_estimado, gatilhos
- [ ] 1.2 Atualizar seeds com valores completos para os 3 riscos padrão existentes

## 2. API REST

- [ ] 2.1 Atualizar `src/api/riscos-padrao.ts`: aceitar todos os campos novos no POST
- [ ] 2.2 Adicionar endpoint PUT `/api/riscos-padrao/:id` para atualização completa
- [ ] 2.3 Adicionar endpoint DELETE `/api/riscos-padrao/:id`

## 3. Frontend — Página de Cadastro

- [ ] 3.1 Criar `RiscosPadraoPage.tsx` com formulário completo (seções: Identificação, Descrição, Métricas, Gatilhos)
- [ ] 3.2 Implementar lista lateral com ações editar/excluir

## 4. Sidebar e Rotas

- [ ] 4.1 Adicionar link "Riscos Padrão" na seção "Cadastros" da sidebar
- [ ] 4.2 Registrar rota `/cadastros/riscos-padrao` com AuthGuard no App.tsx

## 5. Auto-preenchimento no RiskDetailPage

- [ ] 5.1 Expandir `handlePadraoSelect` para preencher todos os campos compatíveis (só se estiverem vazios)
- [ ] 5.2 Garantir que campos de dropdown (probabilidade, impacto, escopo, fonte, categoria, estratégia) são preenchidos corretamente do risco padrão

## 6. Validação

- [ ] 6.1 Testar criação de risco padrão completo com todos os campos
- [ ] 6.2 Testar auto-preenchimento: selecionar risco padrão no formulário de risco → verificar preenchimento