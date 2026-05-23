## Why

A tabela `tb_riscos_padrao` existe apenas com 3 campos (nome, descricao_base, categoria_sugerida), insuficiente para parametrizar riscos completos que sirvam como templates reutilizáveis. O formulário de risco já tem dropdown de Risco Padrão mas o auto-preenchimento é limitado. É necessário expandir a tabela para armazenar todos os campos relevantes, criar a página de CRUD na sidebar "Cadastros" e implementar o auto-preenchimento completo ao selecionar um risco padrão.

## What Changes

- Expandir `tb_riscos_padrao` com todos os campos do formulário de risco, exceto: projeto, risco padrão (auto-referência), situação, análise, data limite e vínculos
- Criar endpoint PUT e DELETE para `/api/riscos-padrao/:id` (GET e POST já existem)
- Criar página `RiscosPadraoPage` com formulário completo (similar ao RiskDetailPage mas sem campos organizacionais)
- Adicionar link "Riscos Padrão" na sidebar sob "Cadastros"
- Atualizar `RiskDetailPage`: ao selecionar um risco padrão, preencher todos os campos compatíveis (descrição, contexto, consequências, escopo, fonte, categoria, probabilidade, impacto, prioridade, estratégia, esforço, custo, gatilhos)

## Capabilities

### New Capabilities
- `riscos-padrao-crud`: Página de cadastro de riscos padrão com formulário completo e auto-preenchimento no formulário de risco

### Modified Capabilities
- `risk-management`: Risco Padrão preenche automaticamente todos os campos compatíveis ao ser selecionado
- `risk-standards`: Expandir tabela tb_riscos_padrao com campos adicionais e CRUD completo
- `domain-cruds`: Adicionar "Riscos Padrão" na seção de cadastros da sidebar

## Impact

- **Banco de dados**: `ALTER TABLE tb_riscos_padrao` com ~12 novas colunas
- **API**: Expandir `src/api/riscos-padrao.ts` com PUT, DELETE e aceitar campos novos no POST
- **Frontend**: Nova página `RiscosPadraoPage` (~200 linhas), atualização `RiskDetailPage` (auto-fill), nova rota, novo link na sidebar
- **Seeds**: Atualizar seeds existentes com os novos campos
