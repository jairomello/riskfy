import type { Database } from "bun:sqlite";

export function seed(db: Database) {
  const count = db.query("SELECT COUNT(*) as c FROM tb_unidades").get() as any;
  const isFresh = count.c === 0;

  if (isFresh) {
    db.exec(`
      INSERT INTO tb_unidades (nome_unidade) VALUES ('Porto Alegre'), ('São Paulo'), ('Rio de Janeiro');
      INSERT INTO tb_areas (nome_area) VALUES ('Engenharia'), ('Tecnologia'), ('Operações');
      INSERT INTO tb_divisoes (nome_divisao) VALUES ('Projetos'), ('Infraestrutura'), ('Desenvolvimento');
      INSERT INTO tb_gerentes (nome_gerente, email_gerente) VALUES
        ('Carlos Silva', 'carlos.silva@riskfy.com'),
        ('Ana Oliveira', 'ana.oliveira@riskfy.com'),
        ('Roberto Santos', 'roberto.santos@riskfy.com');
      INSERT INTO tb_projetos (codigo_projeto, id_unidade, id_area, id_divisao, id_gerente) VALUES
        ('111 - Manhattan', 1, 1, 1, 1),
        ('222 - Brooklyn', 1, 2, 2, 2),
        ('333 - Queens', 2, 1, 3, 3);
      INSERT INTO tb_riscos_padrao (nome_risco_padrao, descricao_base, categoria_sugerida, descricao_risco, contexto_motivo, consequencias_internas, consequencias_cliente, escopo_afetado, fonte_risco, categoria_risco, probabilidade, impacto, prioridade, estrategia_tratamento, esforco_estimado, custo_estimado, gatilhos) VALUES
        ('Atraso de Fornecedor', 'Fornecedor não entrega no prazo contratado, impactando o cronograma do projeto.', 'Cronograma', 'Fornecedor principal pode atrasar entrega de componentes críticos.', 'Dependência de fornecedor único no mercado.', 'Paralisação da equipe de montagem por 2 semanas.', 'Atraso de 15 dias na entrega final ao cliente.', 'Projeto', 'Fornecedor', 'Cronograma', 'Alta', 'Alto', 'Crítica', 'Mitigar', 80, 25000, 'Fornecedor não confirma entrega até 5 dias antes do prazo.'),
        ('Estouro de Orçamento', 'Custos do projeto excedem o budget aprovado devido a variações de escopo.', 'Orçamento', 'Cotação de servidores cloud excede o orçamento aprovado.', 'Variação cambial impacta custos de infraestrutura.', 'Redução da margem de lucro do projeto em 8%.', 'Possível redução de escopo para o cliente.', 'Processo', 'Planejamento', 'Orçamento', 'Muito Alta', 'Alto', 'Crítica', 'Transferir', 20, 50000, 'Cotação do dólar ultrapassa R$ 5,50.'),
        ('Falha Técnica Crítica', 'Componente técnico apresenta falha que compromete a entrega do produto.', 'Qualidade', 'Ambiente de homologação pode ficar indisponível durante fase crítica de testes.', 'Infraestrutura compartilhada com outros projetos.', 'Atraso na validação de entregas e ociosidade da equipe QA.', 'Atraso na aprovação de milestones pelo cliente.', 'Organização', 'Infraestrutura', 'Qualidade', 'Baixa', 'Médio', 'Média', 'Evitar', 16, 5000, 'Ambiente compartilhado agenda janela de manutenção.');
      INSERT INTO tb_riscos (id_projeto, id_risco_padrao, nome_risco, situacao, descricao_risco, contexto_motivo, consequencias_internas, consequencias_cliente, escopo_afetado, fonte_risco, categoria_risco, probabilidade, impacto, prioridade, estrategia_tratamento, analise_status, esforco_estimado, custo_estimado, data_limite_resolucao, gatilhos) VALUES
        (1, 1, 'Atraso na Entrega de Materiais', 'Identificado', 'Fornecedor principal pode atrasar entrega de componentes críticos.', 'Dependência de fornecedor único no mercado.', 'Paralisação da equipe de montagem por 2 semanas.', 'Atraso de 15 dias na entrega final ao cliente.', 'Projeto', 'Fornecedor', 'Cronograma', 'Alta', 'Alto', 'Crítica', 'Mitigar', 'É Novo', 80.0, 25000.00, '2026-06-15', 'Fornecedor não confirma entrega até 5 dias antes do prazo.'),
        (1, NULL, 'Mudança de Escopo pelo Cliente', 'Em Análise', 'Cliente pode solicitar alterações significativas no escopo após aprovação.', 'Histórico de mudanças frequentes em projetos similares.', 'Retrabalho da equipe de engenharia e revisão de cronograma.', 'Possível insatisfação com prazo revisado.', 'Produto', 'Requisitos', 'Escopo', 'Média', 'Médio', 'Média', 'Aceitar', 'Recorrente', 40.0, 15000.00, '2026-07-01', 'Cliente solicita alteração após kickoff de fase.'),
        (2, 2, 'Custo de Infraestrutura Acima do Previsto', 'Em Mitigação', 'Cotação de servidores cloud excede o orçamento aprovado.', 'Variação cambial impacta custos de infraestrutura AWS.', 'Redução da margem de lucro do projeto em 8%.', 'Sem impacto direto, mas possível redução de escopo.', 'Processo', 'Planejamento', 'Orçamento', 'Muito Alta', 'Alto', 'Crítica', 'Transferir', 'É Novo', 20.0, 50000.00, '2026-05-30', 'Cotação do dólar ultrapassa R$ 5,50.'),
        (3, 3, 'Indisponibilidade de Ambiente de Testes', 'Contido', 'Ambiente de homologação pode ficar indisponível durante fase crítica de testes.', 'Infraestrutura compartilhada com outros projetos.', 'Atraso na validação de entregas e ociosidade da equipe QA.', 'Atraso na aprovação de milestones pelo cliente.', 'Organização', 'Infraestrutura', 'Qualidade', 'Baixa', 'Médio', 'Média', 'Evitar', 'Adormecido', 16.0, 5000.00, '2026-08-01', 'Ambiente compartilhado agenda janela de manutenção.');
      INSERT INTO tb_risco_vinculos (id_risco, tipo_vinculo, identificador_externo) VALUES
        (1, 'EAP', '1.2.3'),
        (1, 'Tarefa', 'T-101'),
        (3, 'EAP', '2.1.1');
      INSERT INTO tb_risco_historico (id_risco, usuario, descricao_mudanca, probabilidade_anterior, impacto_anterior) VALUES
        (1, 'admin', 'Risco identificado durante reunião de planejamento.', NULL, NULL),
        (3, 'admin', 'Probabilidade elevada de Média para Muito Alta após nova cotação.', 'Média', 'Alto');
    `);
  }

  seedDomain(db, "tb_situacoes", ["Identificado", "Em Análise", "Em Mitigação", "Contido", "Ocorrido", "Cancelado"]);
  seedDomain(db, "tb_analises", ["É Novo", "Recorrente", "Adormecido"]);
  seedDomain(db, "tb_estrategias", ["Mitigar", "Evitar", "Transferir", "Aceitar", "Explorar", "Compartilhar", "Melhorar"]);
  seedDomain(db, "tb_escopos", ["Projeto", "Produto", "Processo", "Organização"]);
  seedDomain(db, "tb_fontes", ["Planejamento", "Fornecedor", "Técnico", "Requisitos", "Infraestrutura"]);
  seedDomain(db, "tb_categorias", ["Orçamento", "Escopo", "Cronograma", "Qualidade"]);

  try { db.run(`UPDATE tb_riscos_padrao SET descricao_risco = COALESCE(descricao_risco, descricao_base)`); } catch {}
}

function seedDomain(db: Database, table: string, values: string[]) {
  const count = db.query(`SELECT COUNT(*) as c FROM ${table}`).get() as any;
  if (count.c > 0) return;
  const stmt = db.prepare(`INSERT INTO ${table} (nome) VALUES (?)`);
  for (const v of values) stmt.run(v);
}
