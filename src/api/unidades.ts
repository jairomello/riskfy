import { getDb } from "../db";
import { json, error, parseBody } from "./router";

export function unidadesRoutes(method: string, path: string, url: URL, req: Request): Response | Promise<Response> | null {
  if (path === "/api/unidades" && method === "GET") {
    const db = getDb();
    const rows = db.query("SELECT * FROM tb_unidades ORDER BY nome_unidade").all();
    return json(rows);
  }

  if (path === "/api/unidades" && method === "POST") {
    return (async () => {
      const body = await parseBody(req);
      if (!body.nome_unidade) return error("nome_unidade é obrigatório");
      const db = getDb();
      try {
        const result = db.query("INSERT INTO tb_unidades (nome_unidade) VALUES (?) RETURNING *").get(body.nome_unidade);
        return json(result, 201);
      } catch (e: any) {
        if (e.message.includes("UNIQUE")) return error("Unidade já existe", 400);
        throw e;
      }
    })();
  }

  const matchId = path.match(/^\/api\/unidades\/(\d+)$/);
  if (matchId) {
    const id = parseInt(matchId[1]);
    if (method === "GET") {
      const db = getDb();
      const row = db.query("SELECT * FROM tb_unidades WHERE id_unidade = ?").get(id);
      if (!row) return error("Unidade não encontrada", 404);
      return json(row);
    }
    if (method === "PUT") {
      return (async () => {
        const body = await parseBody(req);
        const db = getDb();
        const result = db.query("UPDATE tb_unidades SET nome_unidade = ? WHERE id_unidade = ? RETURNING *").get(body.nome_unidade, id);
        if (!result) return error("Unidade não encontrada", 404);
        return json(result);
      })();
    }
    if (method === "DELETE") {
      const db = getDb();
      db.query("DELETE FROM tb_unidades WHERE id_unidade = ?").run(id);
      return json(null, 204);
    }
  }

  return null;
}
