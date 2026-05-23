import { getDb } from "../db";
import { json, error, parseBody } from "./router";

export function areasRoutes(method: string, path: string, url: URL, req: Request): Response | Promise<Response> | null {
  if (path === "/api/areas" && method === "GET") {
    const db = getDb();
    const rows = db.query("SELECT * FROM tb_areas ORDER BY nome_area").all();
    return json(rows);
  }

  if (path === "/api/areas" && method === "POST") {
    return (async () => {
      const body = await parseBody(req);
      if (!body.nome_area) return error("nome_area é obrigatório");
      const db = getDb();
      try {
        const result = db.query("INSERT INTO tb_areas (nome_area) VALUES (?) RETURNING *").get(body.nome_area);
        return json(result, 201);
      } catch (e: any) {
        if (e.message.includes("UNIQUE")) return error("Área já existe", 400);
        throw e;
      }
    })();
  }

  const matchId = path.match(/^\/api\/areas\/(\d+)$/);
  if (matchId) {
    const id = parseInt(matchId[1]);
    if (method === "GET") {
      const row = getDb().query("SELECT * FROM tb_areas WHERE id_area = ?").get(id);
      if (!row) return error("Área não encontrada", 404);
      return json(row);
    }
    if (method === "PUT") {
      return (async () => {
        const body = await parseBody(req);
        if (!body.nome_area) return error("nome_area é obrigatório");
        try {
          const result = getDb().query("UPDATE tb_areas SET nome_area = ? WHERE id_area = ? RETURNING *").get(body.nome_area, id);
          if (!result) return error("Área não encontrada", 404);
          return json(result);
        } catch (e: any) {
          if (e.message.includes("UNIQUE")) return error("Área já existe", 400);
          throw e;
        }
      })();
    }
    if (method === "DELETE") {
      getDb().query("DELETE FROM tb_areas WHERE id_area = ?").run(id);
      return json(null, 204);
    }
  }

  return null;
}
