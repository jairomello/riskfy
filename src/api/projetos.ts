import { getDb } from "../db";
import { json, error, parseBody } from "./router";

export function projetosRoutes(method: string, path: string, url: URL, req: Request): Response | Promise<Response> | null {
  if (path === "/api/projetos" && method === "GET") {
    const db = getDb();
    const params = url.searchParams;
    let query = `
      SELECT p.*, u.nome_unidade, a.nome_area, d.nome_divisao, g.nome_gerente
      FROM tb_projetos p
      JOIN tb_unidades u ON p.id_unidade = u.id_unidade
      JOIN tb_areas a ON p.id_area = a.id_area
      JOIN tb_divisoes d ON p.id_divisao = d.id_divisao
      JOIN tb_gerentes g ON p.id_gerente = g.id_gerente
      WHERE 1=1
    `;
    const args: any[] = [];

    if (params.get("unidade")) {
      query += " AND p.id_unidade = ?";
      args.push(params.get("unidade"));
    }
    if (params.get("area")) {
      query += " AND p.id_area = ?";
      args.push(params.get("area"));
    }
    if (params.get("divisao")) {
      query += " AND p.id_divisao = ?";
      args.push(params.get("divisao"));
    }

    query += " ORDER BY p.codigo_projeto";
    const rows = db.query(query).all(...args);
    return json(rows);
  }

  if (path === "/api/projetos" && method === "POST") {
    return (async () => {
      const body = await parseBody(req);
      if (!body.codigo_projeto) return error("codigo_projeto é obrigatório");
      if (!body.id_unidade) return error("id_unidade é obrigatório");
      if (!body.id_area) return error("id_area é obrigatório");
      if (!body.id_divisao) return error("id_divisao é obrigatório");
      if (!body.id_gerente) return error("id_gerente é obrigatório");
      try {
        const result = getDb().query(
          "INSERT INTO tb_projetos (codigo_projeto, id_unidade, id_area, id_divisao, id_gerente) VALUES (?, ?, ?, ?, ?) RETURNING *"
        ).get(body.codigo_projeto, body.id_unidade, body.id_area, body.id_divisao, body.id_gerente);
        return json(result, 201);
      } catch (e: any) {
        if (e.message.includes("UNIQUE")) return error("Código de projeto já existe", 400);
        throw e;
      }
    })();
  }

  const matchId = path.match(/^\/api\/projetos\/(\d+)$/);
  if (matchId) {
    const id = parseInt(matchId[1]);
    if (method === "GET") {
      const row = getDb().query(`
        SELECT p.*, u.nome_unidade, a.nome_area, d.nome_divisao, g.nome_gerente
        FROM tb_projetos p
        JOIN tb_unidades u ON p.id_unidade = u.id_unidade
        JOIN tb_areas a ON p.id_area = a.id_area
        JOIN tb_divisoes d ON p.id_divisao = d.id_divisao
        JOIN tb_gerentes g ON p.id_gerente = g.id_gerente
        WHERE p.id_projeto = ?
      `).get(id);
      if (!row) return error("Projeto não encontrado", 404);
      return json(row);
    }
    if (method === "PUT") {
      return (async () => {
        const body = await parseBody(req);
        if (!body.codigo_projeto) return error("codigo_projeto é obrigatório");
        if (!body.id_unidade) return error("id_unidade é obrigatório");
        if (!body.id_area) return error("id_area é obrigatório");
        if (!body.id_divisao) return error("id_divisao é obrigatório");
        if (!body.id_gerente) return error("id_gerente é obrigatório");
        try {
          const row = getDb().query(`
            UPDATE tb_projetos SET codigo_projeto = ?, id_unidade = ?, id_area = ?, id_divisao = ?, id_gerente = ?
            WHERE id_projeto = ? RETURNING *
          `).get(body.codigo_projeto, body.id_unidade, body.id_area, body.id_divisao, body.id_gerente, id);
          if (!row) return error("Projeto não encontrado", 404);
          return json(row);
        } catch (e: any) {
          if (e.message.includes("UNIQUE")) return error("Código de projeto já existe", 400);
          throw e;
        }
      })();
    }
    if (method === "DELETE") {
      getDb().query("DELETE FROM tb_projetos WHERE id_projeto = ?").run(id);
      return json(null, 204);
    }
  }

  return null;
}
