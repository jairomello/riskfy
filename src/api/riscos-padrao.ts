import { getDb } from "../db";
import { json, error, parseBody } from "./router";

const ALL_FIELDS = `
  nome_risco_padrao, descricao_base, categoria_sugerida,
  descricao_risco, contexto_motivo, consequencias_internas, consequencias_cliente,
  escopo_afetado, fonte_risco, categoria_risco, probabilidade, impacto,
  prioridade, estrategia_tratamento, esforco_estimado, custo_estimado, gatilhos
`;

function insertFields(body: any): string {
  return `
    nome_risco_padrao = ?, descricao_base = ?, categoria_sugerida = ?,
    descricao_risco = ?, contexto_motivo = ?, consequencias_internas = ?, consequencias_cliente = ?,
    escopo_afetado = ?, fonte_risco = ?, categoria_risco = ?, probabilidade = ?, impacto = ?,
    prioridade = ?, estrategia_tratamento = ?, esforco_estimado = ?, custo_estimado = ?, gatilhos = ?
  `;
}

function extractValues(body: any): any[] {
  return [
    body.nome_risco_padrao, body.descricao_base || null, body.categoria_sugerida || null,
    body.descricao_risco || null, body.contexto_motivo || null,
    body.consequencias_internas || null, body.consequencias_cliente || null,
    body.escopo_afetado || null, body.fonte_risco || null, body.categoria_risco || null,
    body.probabilidade || null, body.impacto || null, body.prioridade || null,
    body.estrategia_tratamento || null, body.esforco_estimado || 0,
    body.custo_estimado || 0, body.gatilhos || null,
  ];
}

export function riscosPadraoRoutes(method: string, path: string, url: URL, req: Request): Response | Promise<Response> | null {
  if (path === "/api/riscos-padrao" && method === "GET") {
    const rows = getDb().query("SELECT * FROM tb_riscos_padrao ORDER BY nome_risco_padrao").all();
    return json(rows);
  }

  if (path === "/api/riscos-padrao" && method === "POST") {
    return (async () => {
      const body = await parseBody(req);
      if (!body.nome_risco_padrao) return error("nome_risco_padrao é obrigatório");
      try {
        const values = extractValues(body);
        const result = getDb().query(
          `INSERT INTO tb_riscos_padrao (${ALL_FIELDS}) VALUES (${values.map(() => "?").join(", ")}) RETURNING *`
        ).get(...values);
        return json(result, 201);
      } catch (e: any) {
        if (e.message.includes("UNIQUE")) return error("Risco padrão já existe", 400);
        throw e;
      }
    })();
  }

  const matchId = path.match(/^\/api\/riscos-padrao\/(\d+)$/);
  if (matchId) {
    const id = parseInt(matchId[1]);

    if (method === "GET") {
      const row = getDb().query("SELECT * FROM tb_riscos_padrao WHERE id_risco_padrao = ?").get(id);
      if (!row) return error("Risco padrão não encontrado", 404);
      return json(row);
    }

    if (method === "PUT") {
      return (async () => {
        const body = await parseBody(req);
        if (!body.nome_risco_padrao) return error("nome_risco_padrao é obrigatório");
        try {
          const values = extractValues(body);
          const setClause = `
            nome_risco_padrao = ?, descricao_base = ?, categoria_sugerida = ?,
            descricao_risco = ?, contexto_motivo = ?, consequencias_internas = ?, consequencias_cliente = ?,
            escopo_afetado = ?, fonte_risco = ?, categoria_risco = ?, probabilidade = ?, impacto = ?,
            prioridade = ?, estrategia_tratamento = ?, esforco_estimado = ?, custo_estimado = ?, gatilhos = ?
          `;
          const result = getDb().query(
            `UPDATE tb_riscos_padrao SET ${setClause} WHERE id_risco_padrao = ? RETURNING *`
          ).get(...values, id);
          if (!result) return error("Risco padrão não encontrado", 404);
          return json(result);
        } catch (e: any) {
          if (e.message.includes("UNIQUE")) return error("Risco padrão já existe", 400);
          throw e;
        }
      })();
    }

    if (method === "DELETE") {
      getDb().query("DELETE FROM tb_riscos_padrao WHERE id_risco_padrao = ?").run(id);
      return json(null, 204);
    }
  }

  return null;
}