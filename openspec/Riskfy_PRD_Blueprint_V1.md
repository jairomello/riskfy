# Riskfy — Documento de Requisitos de Produto (PRD) e Blueprint Técnico

**Nome do Sistema:** Riskfy  
**Metodologia Base:** Gerenciamento de Riscos baseado no PMI (PMBOK / Practice Standard for Project Risk Management)  
**Stack Tecnológica:** Bun + React (Frontend SPA) + SQLite (Banco de Dados Local Embutido)  
**Alvo de Design:** Desktop First, Modern Dark/Light Slate Theme, Interface Limpa e de Alta Densidade  
**Data do Documento:** Maio de 2026

---

## 1. Visão Geral do Sistema e Engenharia de Negócio

O Riskfy é um sistema web pragmático focado em gerenciamento de projetos sob a ótica estrita de Gestão Baseada em Riscos (Risk-Driven Project Management) conforme preconizado pelo Project Management Institute (PMI). O cerne do sistema reside na premissa de que a navegação e a autorização de escopos operacionais podem acontecer de forma dinâmica em múltiplos níveis hierárquicos: **Unidade, Área, Divisão e Projeto**.

O sistema opera em uma única sessão contextual, onde o usuário seleciona seu escopo de atuação (Ex: Unidade "Porto Alegre" ou Projeto "111 - Manhattan") e toda a interface de listagem, análise matricial qualitativa e relatórios se adaptam imediatamente para refletir os riscos contidos sob aquela árvore estrutural. O Riskfy foi desenhado para eliminar a burocracia, fornecendo um fluxo contínuo de identificação, análise, planejamento de respostas (ameaças e oportunidades) e monitoramento de gatilhos.

### 1.1. Regras de Negócio Cruciais e Edge Cases

- **Escopo Cascata (Contexto de Navegação):** Se o usuário definir o contexto como a Unidade "Porto Alegre", a listagem principal exibirá de forma agregada todos os riscos associados a todas as Áreas, Divisões e Projetos vinculados hierarquicamente a essa unidade. Se selecionar um Projeto específico, a granularidade afunila apenas para os riscos daquele projeto.

- **O Princípio da Oportunidade vs. Ameaça:** Conforme o PMI, riscos não são apenas negativos. O campo "Impacto" e "Tratamento" muda semanticamente dependendo do tipo de risco. Para ameaças, as estratégias são **Mitigar, Evitar, Transferir, Aceitar**. Para oportunidades, as estratégias devem abranger **Explorar, Compartilhar, Melhorar, Aceitar**.

- **Data Limite de Resolução (Gatilhos):** Todo risco ativo possui uma data limite de resolução baseada em seus gatilhos operacionais. Se a data for ultrapassada sem que o tratamento seja disparado, o sistema deve marcar visualmente o risco como **"Crítico/Inadimplente"**.

- **Regra do Registro Duplo (Mesmo Risco em Dois Projetos):** Riscos idênticos em projetos diferentes mantêm IDs independentes de transação, porém herdam a estrutura do "Risco Padrão" para reaproveitamento de descrição, impactos de governança e gatilhos comuns.

---

## 2. Arquitetura de Dados (SQLite Blueprint)

Abaixo encontra-se a modelagem física e lógica do banco de dados SQLite estruturada para suportar integridade referencial completa, reaproveitamento de riscos padrão e rastreabilidade total.

### 2.1. Tabelas de Domínio (Lookups Estáticos e Paramétricos)

```sql
-- Tabelas de Estrutura Organizacional
CREATE TABLE tb_unidades (
  id_unidade INTEGER PRIMARY KEY AUTOINCREMENT,
  nome_unidade TEXT NOT NULL UNIQUE
);

CREATE TABLE tb_areas (
  id_area INTEGER PRIMARY KEY AUTOINCREMENT,
  nome_area TEXT NOT NULL UNIQUE
);

CREATE TABLE tb_divisoes (
  id_divisao INTEGER PRIMARY KEY AUTOINCREMENT,
  nome_divisao TEXT NOT NULL UNIQUE
);

CREATE TABLE tb_gerentes (
  id_gerente INTEGER PRIMARY KEY AUTOINCREMENT,
  nome_gerente TEXT NOT NULL UNIQUE,
  email_gerente TEXT
);

CREATE TABLE tb_projetos (
  id_projeto INTEGER PRIMARY KEY AUTOINCREMENT,
  codigo_projeto TEXT NOT NULL UNIQUE, -- Ex: '111 - Manhattan'
  id_unidade INTEGER NOT NULL,
  id_area INTEGER NOT NULL,
  id_divisao INTEGER NOT NULL,
  id_gerente INTEGER NOT NULL,
  FOREIGN KEY (id_unidade) REFERENCES tb_unidades(id_unidade),
  FOREIGN KEY (id_area) REFERENCES tb_areas(id_area),
  FOREIGN KEY (id_divisao) REFERENCES tb_divisoes(id_divisao),
  FOREIGN KEY (id_gerente) REFERENCES tb_gerentes(id_gerente)
);

-- Cadastro de Riscos Base (Reaproveitamento de Riscos Padrão)
CREATE TABLE tb_riscos_padrao (
  id_risco_padrao INTEGER PRIMARY KEY AUTOINCREMENT,
  nome_risco_padrao TEXT NOT NULL UNIQUE,
  descricao_base TEXT,
  categoria_sugerida TEXT -- Ex: 'Orçamento', 'Escopo', 'Técnico'
);
```

### 2.2. Tabela Principal de Riscos e Tabelas Relacionais

```sql
-- Tabela Principal de Transações de Risco (Tela de Detalhes)
CREATE TABLE tb_riscos (
  id_risco INTEGER PRIMARY KEY AUTOINCREMENT,
  id_projeto INTEGER NOT NULL,
  id_risco_padrao INTEGER, -- Opcional, para riscos herdados de padrão
  nome_risco TEXT NOT NULL,
  situacao TEXT NOT NULL CHECK(situacao IN (
    'Identificado', 'Em Análise', 'Em Mitigação', 'Contido', 'Ocorrido', 'Cancelado'
  )),
  descricao_risco TEXT NOT NULL,
  contexto_motivo TEXT,
  consequencias_internas TEXT,
  consequencias_cliente TEXT,

  -- Vetores de Classificação do PMI
  escopo_afetado TEXT NOT NULL CHECK(escopo_afetado IN (
    'Projeto', 'Produto', 'Processo', 'Organização'
  )),
  fonte_risco TEXT NOT NULL,       -- Ex: 'Planejamento', 'Fornecedor', 'Técnico'
  categoria_risco TEXT NOT NULL,   -- Ex: 'Orçamento', 'Cronograma', 'Qualidade'

  -- Matriz de Probabilidade x Impacto (Valores de 1 a 5)
  probabilidade TEXT NOT NULL CHECK(probabilidade IN (
    'Muito Baixa', 'Baixa', 'Média', 'Alta', 'Muito Alta'
  )),
  impacto TEXT NOT NULL CHECK(impacto IN (
    'Muito Baixo', 'Baixo', 'Médio', 'Alto', 'Muito Alto'
  )),
  prioridade TEXT NOT NULL CHECK(prioridade IN ('Baixa', 'Média', 'Alta', 'Crítica')),

  -- Plano de Resposta e Governança
  estrategia_tratamento TEXT NOT NULL CHECK(estrategia_tratamento IN (
    'Mitigar', 'Evitar', 'Transferir', 'Aceitar', 'Explorar', 'Compartilhar', 'Melhorar'
  )),
  analise_status TEXT NOT NULL CHECK(analise_status IN ('É Novo', 'Recorrente', 'Adormecido')),
  esforco_estimado REAL DEFAULT 0.00,
  custo_estimado REAL DEFAULT 0.00,
  data_limite_resolucao TEXT,   -- ISO8601 YYYY-MM-DD
  gatilhos TEXT,

  -- Auditoria Simples
  editado_por TEXT DEFAULT 'admin',
  atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (id_projeto) REFERENCES tb_projetos(id_projeto),
  FOREIGN KEY (id_risco_padrao) REFERENCES tb_riscos_padrao(id_risco_padrao)
);

-- Vínculos com Estrutura Analítica do Projeto (EAP), Tarefas ou IDs de Produtos Externos
CREATE TABLE tb_risco_vinculos (
  id_vinculo INTEGER PRIMARY KEY AUTOINCREMENT,
  id_risco INTEGER NOT NULL,
  tipo_vinculo TEXT NOT NULL CHECK(tipo_vinculo IN ('EAP', 'Tarefa', 'Produto')),
  identificador_externo TEXT NOT NULL, -- Código ou ID da tarefa/EAP (Ex: '1.2.3.1')
  FOREIGN KEY (id_risco) REFERENCES tb_riscos(id_risco) ON DELETE CASCADE
);

-- Linha do Tempo e Evolução Histórica do Risco
CREATE TABLE tb_risco_historico (
  id_historico INTEGER PRIMARY KEY AUTOINCREMENT,
  id_risco INTEGER NOT NULL,
  data_alteracao DATETIME DEFAULT CURRENT_TIMESTAMP,
  usuario TEXT NOT NULL,
  descricao_mudanca TEXT NOT NULL,
  probabilidade_anterior TEXT,
  impacto_anterior TEXT,
  FOREIGN KEY (id_risco) REFERENCES tb_riscos(id_risco) ON DELETE CASCADE
);
```

---

## 3. Design System & Identidade Visual (Tailwind Slate Theme)

A UI do Riskfy foi projetada sob uma estética **SaaS Enterprise de alta densidade**. O objetivo é disponibilizar o máximo de informações e controles sem poluição visual, otimizando cliques e o foco do Engenheiro de Projetos.

### 3.1. Paleta de Cores e Tokens Visuais

| Elemento de UI | Classe Tailwind / Hex | Propósito e Aplicação |
|---|---|---|
| Fundo Geral da Aplicação | `bg-slate-900` (Dark) ou `bg-slate-50` (Light) | Base neutra de baixo contraste para evitar fadiga ocular. |
| Containers e Painéis | `bg-slate-800` / `bg-white` com `border-slate-200` | Efeito de cartões planos delimitados com bordas finas de 1px. |
| Cor de Destaque Primária | `bg-indigo-600` / `text-indigo-600` | Ações afirmativas principais (Salvar, Gravar, Incluir Risco). |
| Feedback de Risco Alto/Crítico | `bg-rose-500` / `text-rose-600` | Indicação de riscos com impacto Crítico na Matriz e Ação Excluir. |
| Feedback de Risco Médio | `bg-amber-500` / `text-amber-600` | Sinalização de atenção para riscos em análise ou probabilidade moderada. |
| Textos Principais | `text-slate-100` (Dark) ou `text-slate-900` (Light) | Legibilidade máxima com fontes corporativas sem serifa (Inter, Sans). |

### 3.2. Regras de Layout Desktop First

- **Sem Scroll Lateral:** Tabelas de dados utilizam truncamento de texto inteligente e quebras automáticas para garantir exibição total em telas de no mínimo **1280px** de largura.
- **Foco em Teclado:** Todos os campos do formulário de riscos devem respeitar a ordenação lógica da tecla `Tab` para preenchimento sequencial acelerado (Estilo RTM - Risk Traceability Matrix).

---

## 4. Especificação de Telas e Mockups de Interface

### 4.1. Tela 0: Login Simplificado (Mock Obrigatório)

**Funcionamento:** Uma tela limpa e centralizada com um cartão de login contendo campos de usuário e senha.

**Regra Especial:** Não há integração com JWT ou OAuth neste momento. O sistema valida de forma rígida através de constantes no código frontend: `user === 'admin' && password === 'admin'`. Caso os dados estejam corretos, armazena uma flag simples no `localStorage` e redireciona para o painel principal.

### 4.2. Tela 1: Cockpit Principal (Listagem, Filtros de Escopo e Matriz de Riscos)

Esta tela corresponde ao primeiro desenho do protótipo. Ela se divide em uma barra superior de contexto, uma tabela densa de dados à esquerda e um painel analítico à direita.

#### Componente A: Header de Contexto Hierárquico Cascata

- **Filtros Conectados:** Possui 4 dropdowns de seleção em linha: Unidade, Área, Divisão, Projeto e um campo livre para o Gerente do Projeto.
- **Comportamento Reativo:** Quando o usuário altera a Unidade para "Porto Alegre", o sistema faz uma requisição filtrando os riscos de todos os projetos sob essa unidade. A seleção limpa ou preenche automaticamente os dropdowns dependentes de acordo com a árvore do banco SQLite.
- **Barra de Ações de Lote:** Botões estilizados em azul slate: `Incluir`, `Abrir`, `Excluir`, `Relatório`, `Observação`, `Evolução`, `Visibilidade` e `Filtros Avançados`.

#### Componente B: Tabela de Riscos (Grid Principal)

- **Colunas Mapeadas:** Unidade | Área | Divisão | Projeto | Gerente | Código & Nome do Risco | Situação | Criticidade.
- **Paginação Dinâmica:** Barra inferior com links numéricos rápidos (Ex: `<< Prev 1 2 3 4 5 6 Next >>`).

#### Componente C: Painel Lateral Analítico (Matriz 5x5 Dinâmica)

- **Matriz de Probabilidade x Impacto:** Um grid visual 5x5 cujos eixos vão de A a E (ou 1 a 5). Cada célula renderiza o número de riscos ativos que caem naquele cruzamento exato (Ex: Probabilidade Alta [D] x Impacto Alto [D] exibe um badge numérico destacado). Clicar na célula filtra instantaneamente a listagem da esquerda para exibir apenas os riscos daquele quadrante da matriz.
- **Gráfico de Linha de Tendência de Evolução:** Um componente de gráfico SVG estático interno que renderiza a variação do índice agregado de risco do projeto ao longo dos últimos meses.

### 4.3. Tela 2: Central de Detalhes e Cadastro Completo de Risco

Esta tela corresponde ao segundo protótipo. É um formulário detalhado estruturado para cobrir todas as variáveis de controle exigidas por auditorias baseadas no PMI.

#### Organização dos Campos do Formulário

- **Header de Estado do Registro:** Exibe o status da sessão (Ex: "Quem está visualizando este registro?", "Quem está editando este Registro?"). Botões superiores de gravação: `Gravar`, `Editar`, `Excluir`, `Analisar`, `Histórico`, `Relatório`, `Propriedades`.

- **Bloco Organizacional (ReadOnly/Preenchido por Contexto):** Inputs para Unidade, Área, Divisão, Projeto, Gerente e Confidencialidade do Risco.

- **Linha de Identificação:** Campo numérico curto de Cód. Risco (Auto-incremento ou numeração manual de projeto) e campo de texto expandido para o Nome do Risco (Ex: "Risco de Não Recebimento"). Campo Dropdown para Situação do Risco.

- **Áreas de Texto Expandido (Campos de Justificativa de Negócio):**
  - **Descrição do Risco:** Descrição clara do evento incerto.
  - **Contexto (Por que esse risco?):** Detalhamento de fatores internos ou externos que geram o risco.
  - **Consequências Internas:** Impactos operacionais na equipe, margem financeira e cronograma interno.
  - **Consequências para o Cliente:** Desdobramentos comerciais, atrasos na entrega e impacto de imagem no cliente.

- **Métricas de Análise e Impacto (Dropdowns Selecionáveis):**
  - **Escopo Afetado:** Projeto / Produto / Processo / Organização.
  - **Fonte do Risco:** Seleção de categorias padrão (Planejamento, Fornecedores, Requisitos, Infraestrutura).
  - **Categoria do Risco:** Orçamento / Escopo / Cronograma / Qualidade.
  - **Probabilidade e Impacto:** Escalas qualificativas de 5 níveis.
  - **Prioridade:** Calculada automaticamente com base na probabilidade e impacto, ou definida manualmente pelo gestor (Baixa, Média, Alta, Crítica).
  - **Tratamento:** Definição da estratégia PMI (Mitigar, Evitar, Transferir, Aceitar). **⚠️ Nota: Nunca esquecer a opção ACEITAR no dropdown.**
  - **Análise:** Filtro de classificação temporal (É Novo, Recorrente, Adormecido).

- **Campos Financeiros e Esforço:** Campos numéricos configurados para moeda e horas decimais: Esforço Estimado (Horas) e Custo Estimado (R$).

- **Gatilhos e Monitoramento:** Campo de input de texto longo para especificação de Gatilhos (Triggers) — eventos que disparam a ação de contingência (Ex: "Cliente posterga pagamento de produto entregue e aprovado").

---

## 5. Épicos e Histórias de Usuário (Pronto para Alimentar IAs de Código)

Esta seção decompõe o Riskfy em blocos funcionais com critérios de aceitação rígidos, estruturados para entrada direta em geradores de código.

### Épico 1: Core da Estrutura Organizacional e Navegação em Cascata — `EPI-01`

**História de Usuário: Navegação Inteligente de Escopo**

> Como Gestor de Riscos e CTO,  
> Quero selecionar uma combinação de Unidade, Área, Divisão e Projeto na barra superior,  
> Para que a listagem de riscos exiba unicamente os dados aplicáveis àquele escopo selecionado de forma reativa.

- **Critério de Aceitação 1:** Se nenhuma seleção for feita, a tela padrão exibe todos os riscos salvos de todos os projetos (Visão Consolidada Corporativa).
- **Critério de Aceitação 2:** Ao escolher a Unidade "Porto Alegre", o dropdown de Projetos deve listar apenas os projetos associados àquela Unidade no SQLite.
- **Critério de Aceitação 3:** A tabela deve atualizar seu estado interno em React assim que qualquer dropdown sofrer alteração (`OnChange` Event Triggered).

### Épico 2: Motor de Gestão e Formulário de Riscos (PMI Compliant) — `EPI-02`

**História de Usuário: Criação de Risco com Mitigação e Aceitação**

> Como Engenheiro de Projetos,  
> Quero cadastrar um novo risco preenchendo as métricas qualitativas e descrições de consequências,  
> Para que o plano de resposta do projeto fique documentado de acordo com as boas práticas do PMI.

- **Critério de Aceitação 1:** O formulário deve obrigar o preenchimento de Nome do Risco, Descrição, Probabilidade e Impacto antes de liberar a gravação.
- **Critério de Aceitação 2:** O dropdown de estratégia de tratamento **DEVE** incluir explicitamente a opção **"Aceitar"** para riscos que a governança decidiu não atuar ativamente.
- **Critério de Aceitação 3:** Adicionar um campo de data limite para a resolução do risco. Se a data for menor que o dia atual e a situação for "Identificado", adicionar uma borda vermelha indicativa de atraso crítico.
- **Critério de Aceitação 4:** Permitir o vínculo do risco com um identificador de pacote de trabalho da EAP (Ex: campo string livre para digitar "1.2.3").

### Épico 3: Mapeamento Analítico e Matriz 5x5 Visual — `EPI-03`

**História de Usuário: Interação com a Matriz de Probabilidade x Impacto**

> Como Diretor de Tecnologia,  
> Quero visualizar a distribuição dos riscos em uma matriz colorida de 25 quadrantes,  
> Para identificar imediatamente quais riscos exigem atenção urgente e disparar planos de contingência.

- **Critério de Aceitação 1:** A matriz deve computar via código (JavaScript/React reduzindo o array de riscos) a quantidade exata de registros para cada combinação de Probabilidade e Impacto.
- **Critério de Aceitação 2:** Ao clicar no quadrante correspondente a Alta probabilidade e Alto impacto, a tabela ao lado deve ocultar temporariamente todos os outros riscos e listar apenas os riscos mapeados naquele quadrante.

---

## 6. Estratégia de Implementação e Passos para a IA

### Instruções Próximas de Construção (Prompt Base de Geração de Código)

Utilize o gerenciador de pacotes **Bun** para instalar as dependências de uma aplicação Single Page Application (SPA) com React. Para o banco de dados, utilize o pacote nativo `bun:sqlite` ou o driver oficial do SQLite3 para Node/Bun. Crie uma API interna simples utilizando o servidor embutido do Bun (`Bun.serve`) que responda aos endpoints REST de listagem, inserção e atualização de riscos na mesma aplicação. Crie os estados globais do React utilizando **Context API** ou gerenciamento simples de estado local para controlar o contexto hierárquico das telas.
