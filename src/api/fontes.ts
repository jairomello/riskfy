import { getDb } from "../db";
import { json, error, parseBody } from "./router";

export function fontesRoutes(method: string, path: string, url: URL, req: Request): Response | Promise<Response> | null {
  if (path === "/api/fontes" && method === "GET") {
    const rows = getDb().query("SELECT * FROM tb_fontes ORDER BY nome").all();
    return json(rows);
  }

  if (path === "/api/fontes" && method === "POST") {
    return (async () => {
      const body = await parseBody(req);
      if (!body.nome) return error("nome é obrigatório");
      try {
        const result = getDb().query("INSERT INTO tb_fontes (nome) VALUES (?) RETURNING *").get(body.nome);
        return json(result, 201);
      } catch (e: any) {
        if (e.message.includes("UNIQUE")) return error("Fonte já existe", 400);
        throw e;
      }
    })();
  }

  const matchId = path.match(/^\/api\/fontes\/(\d+)$/);
  if (matchId) {
    const id = parseInt(matchId[1]);
    if (method === "GET") {
      const row = getDb().query("SELECT * FROM tb_fontes WHERE id = ?").get(id);
      if (!row) return error("Fonte não encontrada", 404);
      return json(row);
    }
    if (method === "PUT") {
      return (async () => {
        const body = await parseBody(req);
        if (!body.nome) return error("nome é obrigatório");
        try {
          const result = getDb().query("UPDATE tb_fontes SET nome = ? WHERE id = ? RETURNING *").get(body.nome, id);
          if (!result) return error("Fonte não encontrada", 404);
          return json(result);
        } catch (e: any) {
          if (e.message.includes("UNIQUE")) return error("Fonte já existe", 400);
          throw e;
        }
      })();
    }
    if (method === "DELETE") {
      getDb().query("DELETE FROM tb_fontes WHERE id = ?").run(id);
      return json(null, 204);
    }
  }

  return null;
}