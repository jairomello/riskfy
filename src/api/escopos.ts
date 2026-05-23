import { getDb } from "../db";
import { json, error, parseBody } from "./router";

export function escoposRoutes(method: string, path: string, url: URL, req: Request): Response | Promise<Response> | null {
  if (path === "/api/escopos" && method === "GET") {
    const rows = getDb().query("SELECT * FROM tb_escopos ORDER BY nome").all();
    return json(rows);
  }

  if (path === "/api/escopos" && method === "POST") {
    return (async () => {
      const body = await parseBody(req);
      if (!body.nome) return error("nome é obrigatório");
      try {
        const result = getDb().query("INSERT INTO tb_escopos (nome) VALUES (?) RETURNING *").get(body.nome);
        return json(result, 201);
      } catch (e: any) {
        if (e.message.includes("UNIQUE")) return error("Escopo já existe", 400);
        throw e;
      }
    })();
  }

  const matchId = path.match(/^\/api\/escopos\/(\d+)$/);
  if (matchId) {
    const id = parseInt(matchId[1]);
    if (method === "GET") {
      const row = getDb().query("SELECT * FROM tb_escopos WHERE id = ?").get(id);
      if (!row) return error("Escopo não encontrado", 404);
      return json(row);
    }
    if (method === "PUT") {
      return (async () => {
        const body = await parseBody(req);
        if (!body.nome) return error("nome é obrigatório");
        try {
          const result = getDb().query("UPDATE tb_escopos SET nome = ? WHERE id = ? RETURNING *").get(body.nome, id);
          if (!result) return error("Escopo não encontrado", 404);
          return json(result);
        } catch (e: any) {
          if (e.message.includes("UNIQUE")) return error("Escopo já existe", 400);
          throw e;
        }
      })();
    }
    if (method === "DELETE") {
      getDb().query("DELETE FROM tb_escopos WHERE id = ?").run(id);
      return json(null, 204);
    }
  }

  return null;
}