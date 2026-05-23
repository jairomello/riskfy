import type { Database } from "bun:sqlite";

export function migrate(db: Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS tb_unidades (
      id_unidade INTEGER PRIMARY KEY AUTOINCREMENT,
      nome_unidade TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS tb_areas (
      id_area INTEGER PRIMARY KEY AUTOINCREMENT,
      nome_area TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS tb_divisoes (
      id_divisao INTEGER PRIMARY KEY AUTOINCREMENT,
      nome_divisao TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS tb_gerentes (
      id_gerente INTEGER PRIMARY KEY AUTOINCREMENT,
      nome_gerente TEXT NOT NULL UNIQUE,
      email_gerente TEXT
    );

    CREATE TABLE IF NOT EXISTS tb_projetos (
      id_projeto INTEGER PRIMARY KEY AUTOINCREMENT,
      codigo_projeto TEXT NOT NULL UNIQUE,
      id_unidade INTEGER NOT NULL,
      id_area INTEGER NOT NULL,
      id_divisao INTEGER NOT NULL,
      id_gerente INTEGER NOT NULL,
      FOREIGN KEY (id_unidade) REFERENCES tb_unidades(id_unidade),
      FOREIGN KEY (id_area) REFERENCES tb_areas(id_area),
      FOREIGN KEY (id_divisao) REFERENCES tb_divisoes(id_divisao),
      FOREIGN KEY (id_gerente) REFERENCES tb_gerentes(id_gerente)
    );

    CREATE TABLE IF NOT EXISTS tb_riscos_padrao (
      id_risco_padrao INTEGER PRIMARY KEY AUTOINCREMENT,
      nome_risco_padrao TEXT NOT NULL UNIQUE,
      descricao_base TEXT,
      categoria_sugerida TEXT,
      descricao_risco TEXT,
      contexto_motivo TEXT,
      consequencias_internas TEXT,
      consequencias_cliente TEXT,
      escopo_afetado TEXT,
      fonte_risco TEXT,
      categoria_risco TEXT,
      probabilidade TEXT,
      impacto TEXT,
      prioridade TEXT,
      estrategia_tratamento TEXT,
      esforco_estimado REAL DEFAULT 0,
      custo_estimado REAL DEFAULT 0,
      gatilhos TEXT
    );

    CREATE TABLE IF NOT EXISTS tb_riscos (
      id_risco INTEGER PRIMARY KEY AUTOINCREMENT,
      id_projeto INTEGER NOT NULL,
      id_risco_padrao INTEGER,
      nome_risco TEXT NOT NULL,
      situacao TEXT NOT NULL CHECK(situacao IN (
        'Identificado', 'Em Análise', 'Em Mitigação', 'Contido', 'Ocorrido', 'Cancelado'
      )),
      descricao_risco TEXT NOT NULL,
      contexto_motivo TEXT,
      consequencias_internas TEXT,
      consequencias_cliente TEXT,
      escopo_afetado TEXT NOT NULL CHECK(escopo_afetado IN (
        'Projeto', 'Produto', 'Processo', 'Organização'
      )),
      fonte_risco TEXT NOT NULL,
      categoria_risco TEXT NOT NULL,
      probabilidade TEXT NOT NULL CHECK(probabilidade IN (
        'Muito Baixa', 'Baixa', 'Média', 'Alta', 'Muito Alta'
      )),
      impacto TEXT NOT NULL CHECK(impacto IN (
        'Muito Baixo', 'Baixo', 'Médio', 'Alto', 'Muito Alto'
      )),
      prioridade TEXT NOT NULL CHECK(prioridade IN ('Baixa', 'Média', 'Alta', 'Crítica')),
      estrategia_tratamento TEXT NOT NULL CHECK(estrategia_tratamento IN (
        'Mitigar', 'Evitar', 'Transferir', 'Aceitar', 'Explorar', 'Compartilhar', 'Melhorar'
      )),
      analise_status TEXT NOT NULL CHECK(analise_status IN ('É Novo', 'Recorrente', 'Adormecido')),
      esforco_estimado REAL DEFAULT 0.00,
      custo_estimado REAL DEFAULT 0.00,
      data_limite_resolucao TEXT,
      gatilhos TEXT,
      editado_por TEXT DEFAULT 'admin',
      atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (id_projeto) REFERENCES tb_projetos(id_projeto),
      FOREIGN KEY (id_risco_padrao) REFERENCES tb_riscos_padrao(id_risco_padrao)
    );

    CREATE TABLE IF NOT EXISTS tb_risco_vinculos (
      id_vinculo INTEGER PRIMARY KEY AUTOINCREMENT,
      id_risco INTEGER NOT NULL,
      tipo_vinculo TEXT NOT NULL CHECK(tipo_vinculo IN ('EAP', 'Tarefa', 'Produto')),
      identificador_externo TEXT NOT NULL,
      FOREIGN KEY (id_risco) REFERENCES tb_riscos(id_risco) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS tb_risco_historico (
      id_historico INTEGER PRIMARY KEY AUTOINCREMENT,
      id_risco INTEGER NOT NULL,
      data_alteracao DATETIME DEFAULT CURRENT_TIMESTAMP,
      usuario TEXT NOT NULL,
      descricao_mudanca TEXT NOT NULL,
      probabilidade_anterior TEXT,
      impacto_anterior TEXT,
      FOREIGN KEY (id_risco) REFERENCES tb_riscos(id_risco) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS tb_situacoes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS tb_analises (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS tb_estrategias (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS tb_escopos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS tb_fontes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS tb_categorias (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL UNIQUE
    );
  `);

  const cols = [
    "descricao_risco TEXT",
    "contexto_motivo TEXT",
    "consequencias_internas TEXT",
    "consequencias_cliente TEXT",
    "escopo_afetado TEXT",
    "fonte_risco TEXT",
    "categoria_risco TEXT",
    "probabilidade TEXT",
    "impacto TEXT",
    "prioridade TEXT",
    "estrategia_tratamento TEXT",
    "esforco_estimado REAL DEFAULT 0",
    "custo_estimado REAL DEFAULT 0",
    "gatilhos TEXT",
  ];
  for (const col of cols) {
    try { db.run(`ALTER TABLE tb_riscos_padrao ADD COLUMN ${col}`); } catch {}
  }
}
