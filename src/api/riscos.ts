import { getDb } from "../db";
import { json, error, parseBody } from "./router";

export function riscosRoutes(method: string, path: string, url: URL, req: Request): Response | Promise<Response> | null {
  if (path === "/api/riscos" && method === "GET") {
    const db = getDb();
    const params = url.searchParams;
    let query = `
      SELECT r.*, p.codigo_projeto, u.nome_unidade, a.nome_area, d.nome_divisao, g.nome_gerente
      FROM tb_riscos r
      JOIN tb_projetos p ON r.id_projeto = p.id_projeto
      JOIN tb_unidades u ON p.id_unidade = u.id_unidade
      JOIN tb_areas a ON p.id_area = a.id_area
      JOIN tb_divisoes d ON p.id_divisao = d.id_divisao
      JOIN tb_gerentes g ON p.id_gerente = g.id_gerente
      WHERE 1=1
    `;
    const args: any[] = [];

    if (params.get("projeto")) { query += " AND r.id_projeto = ?"; args.push(params.get("projeto")); }
    if (params.get("unidade")) { query += " AND p.id_unidade = ?"; args.push(params.get("unidade")); }
    if (params.get("area")) { query += " AND p.id_area = ?"; args.push(params.get("area")); }
    if (params.get("divisao")) { query += " AND p.id_divisao = ?"; args.push(params.get("divisao")); }
    if (params.get("situacao")) { query += " AND r.situacao = ?"; args.push(params.get("situacao")); }
    if (params.get("prioridade")) { query += " AND r.prioridade = ?"; args.push(params.get("prioridade")); }
    if (params.get("gerente")) { query += " AND g.nome_gerente LIKE ?"; args.push(`%${params.get("gerente")}%`); }

    query += " ORDER BY r.id_risco DESC";
    const rows = db.query(query).all(...args);
    return json(rows);
  }

  if (path === "/api/riscos" && method === "POST") {
    return (async () => {
      const body = await parseBody(req);
      if (!body.nome_risco) return error("nome_risco é obrigatório");
      if (!body.descricao_risco) return error("descricao_risco é obrigatório");
      if (!body.probabilidade) return error("probabilidade é obrigatório");
      if (!body.impacto) return error("impacto é obrigatório");
      if (!body.id_projeto) return error("id_projeto é obrigatório");

      const db = getDb();
      const result = db.query(`
        INSERT INTO tb_riscos (
          id_projeto, id_risco_padrao, nome_risco, situacao, descricao_risco,
          contexto_motivo, consequencias_internas, consequencias_cliente,
          escopo_afetado, fonte_risco, categoria_risco, probabilidade, impacto,
          prioridade, estrategia_tratamento, analise_status, esforco_estimado,
          custo_estimado, data_limite_resolucao, gatilhos
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING *
      `).get(
        body.id_projeto, body.id_risco_padrao || null, body.nome_risco,
        body.situacao || "Identificado", body.descricao_risco,
        body.contexto_motivo || null, body.consequencias_internas || null,
        body.consequencias_cliente || null, body.escopo_afetado || "Projeto",
        body.fonte_risco || "Planejamento", body.categoria_risco || "Escopo",
        body.probabilidade, body.impacto, body.prioridade || "Média",
        body.estrategia_tratamento || "Mitigar", body.analise_status || "É Novo",
        body.esforco_estimado || 0, body.custo_estimado || 0,
        body.data_limite_resolucao || null, body.gatilhos || null
      );
      return json(result, 201);
    })();
  }

  const matchHistorico = path.match(/^\/api\/riscos\/(\d+)\/historico$/);
  if (matchHistorico && method === "GET") {
    const id = parseInt(matchHistorico[1]);
    const rows = getDb().query(
      "SELECT * FROM tb_risco_historico WHERE id_risco = ? ORDER BY data_alteracao DESC"
    ).all(id);
    return json(rows);
  }

  if (matchHistorico && method === "POST") {
    return (async () => {
      const id = parseInt(matchHistorico[1]);
      const body = await parseBody(req);
      const result = getDb().query(`
        INSERT INTO tb_risco_historico (id_risco, usuario, descricao_mudanca, probabilidade_anterior, impacto_anterior)
        VALUES (?, ?, ?, ?, ?) RETURNING *
      `).get(id, body.usuario || "admin", body.descricao_mudanca, body.probabilidade_anterior || null, body.impacto_anterior || null);
      return json(result, 201);
    })();
  }

  const matchVinculos = path.match(/^\/api\/riscos\/(\d+)\/vinculos$/);
  if (matchVinculos && method === "GET") {
    const id = parseInt(matchVinculos[1]);
    const rows = getDb().query("SELECT * FROM tb_risco_vinculos WHERE id_risco = ?").all(id);
    return json(rows);
  }

  if (matchVinculos && method === "POST") {
    return (async () => {
      const id = parseInt(matchVinculos[1]);
      const body = await parseBody(req);
      if (!body.tipo_vinculo) return error("tipo_vinculo é obrigatório");
      if (!body.identificador_externo) return error("identificador_externo é obrigatório");
      const result = getDb().query(
        "INSERT INTO tb_risco_vinculos (id_risco, tipo_vinculo, identificador_externo) VALUES (?, ?, ?) RETURNING *"
      ).get(id, body.tipo_vinculo, body.identificador_externo);
      return json(result, 201);
    })();
  }

  const matchDeleteVinculo = path.match(/^\/api\/riscos\/\d+\/vinculos\/(\d+)$/);
  if (matchDeleteVinculo && method === "DELETE") {
    const idVinculo = parseInt(matchDeleteVinculo[1]);
    getDb().query("DELETE FROM tb_risco_vinculos WHERE id_vinculo = ?").run(idVinculo);
    return json(null, 204);
  }

  const matchId = path.match(/^\/api\/riscos\/(\d+)$/);
  if (matchId) {
    const id = parseInt(matchId[1]);

    if (method === "GET") {
      const row = getDb().query(`
        SELECT r.*, p.codigo_projeto, u.nome_unidade, a.nome_area, d.nome_divisao, g.nome_gerente
        FROM tb_riscos r
        JOIN tb_projetos p ON r.id_projeto = p.id_projeto
        JOIN tb_unidades u ON p.id_unidade = u.id_unidade
        JOIN tb_areas a ON p.id_area = a.id_area
        JOIN tb_divisoes d ON p.id_divisao = d.id_divisao
        JOIN tb_gerentes g ON p.id_gerente = g.id_gerente
        WHERE r.id_risco = ?
      `).get(id);
      if (!row) return error("Risco não encontrado", 404);
      return json(row);
    }

    if (method === "PUT") {
      return (async () => {
        const body = await parseBody(req);
        const db = getDb();
        const existing = db.query("SELECT * FROM tb_riscos WHERE id_risco = ?").get(id) as any;
        if (!existing) return error("Risco não encontrado", 404);

        const result = db.query(`
          UPDATE tb_riscos SET
            id_projeto = ?, id_risco_padrao = ?, nome_risco = ?, situacao = ?,
            descricao_risco = ?, contexto_motivo = ?, consequencias_internas = ?,
            consequencias_cliente = ?, escopo_afetado = ?, fonte_risco = ?,
            categoria_risco = ?, probabilidade = ?, impacto = ?, prioridade = ?,
            estrategia_tratamento = ?, analise_status = ?, esforco_estimado = ?,
            custo_estimado = ?, data_limite_resolucao = ?, gatilhos = ?,
            atualizado_em = CURRENT_TIMESTAMP
          WHERE id_risco = ? RETURNING *
        `).get(
          body.id_projeto ?? existing.id_projeto, body.id_risco_padrao ?? existing.id_risco_padrao,
          body.nome_risco ?? existing.nome_risco, body.situacao ?? existing.situacao,
          body.descricao_risco ?? existing.descricao_risco, body.contexto_motivo ?? existing.contexto_motivo,
          body.consequencias_internas ?? existing.consequencias_internas,
          body.consequencias_cliente ?? existing.consequencias_cliente,
          body.escopo_afetado ?? existing.escopo_afetado, body.fonte_risco ?? existing.fonte_risco,
          body.categoria_risco ?? existing.categoria_risco, body.probabilidade ?? existing.probabilidade,
          body.impacto ?? existing.impacto, body.prioridade ?? existing.prioridade,
          body.estrategia_tratamento ?? existing.estrategia_tratamento,
          body.analise_status ?? existing.analise_status,
          body.esforco_estimado ?? existing.esforco_estimado,
          body.custo_estimado ?? existing.custo_estimado,
          body.data_limite_resolucao ?? existing.data_limite_resolucao,
          body.gatilhos ?? existing.gatilhos, id
        );

        if (body.probabilidade && body.probabilidade !== existing.probabilidade ||
            body.impacto && body.impacto !== existing.impacto) {
          db.query(`
            INSERT INTO tb_risco_historico (id_risco, usuario, descricao_mudanca, probabilidade_anterior, impacto_anterior)
            VALUES (?, 'admin', ?, ?, ?)
          `).run(id,
            `Probabilidade: ${existing.probabilidade} → ${body.probabilidade || existing.probabilidade}, Impacto: ${existing.impacto} → ${body.impacto || existing.impacto}`,
            existing.probabilidade, existing.impacto
          );
        }

        return json(result);
      })();
    }

    if (method === "DELETE") {
      getDb().query("DELETE FROM tb_riscos WHERE id_risco = ?").run(id);
      return json(null, 204);
    }
  }

  return null;
}
