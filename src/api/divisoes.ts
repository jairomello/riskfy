import { getDb } from "../db";
import { json, error, parseBody } from "./router";

export function divisoesRoutes(method: string, path: string, url: URL, req: Request): Response | Promise<Response> | null {
  if (path === "/api/divisoes" && method === "GET") {
    const rows = getDb().query("SELECT * FROM tb_divisoes ORDER BY nome_divisao").all();
    return json(rows);
  }

  if (path === "/api/divisoes" && method === "POST") {
    return (async () => {
      const body = await parseBody(req);
      if (!body.nome_divisao) return error("nome_divisao é obrigatório");
      try {
        const result = getDb().query("INSERT INTO tb_divisoes (nome_divisao) VALUES (?) RETURNING *").get(body.nome_divisao);
        return json(result, 201);
      } catch (e: any) {
        if (e.message.includes("UNIQUE")) return error("Divisão já existe", 400);
        throw e;
      }
    })();
  }

  const matchId = path.match(/^\/api\/divisoes\/(\d+)$/);
  if (matchId) {
    const id = parseInt(matchId[1]);
    if (method === "GET") {
      const row = getDb().query("SELECT * FROM tb_divisoes WHERE id_divisao = ?").get(id);
      if (!row) return error("Divisão não encontrada", 404);
      return json(row);
    }
    if (method === "PUT") {
      return (async () => {
        const body = await parseBody(req);
        if (!body.nome_divisao) return error("nome_divisao é obrigatório");
        try {
          const result = getDb().query("UPDATE tb_divisoes SET nome_divisao = ? WHERE id_divisao = ? RETURNING *").get(body.nome_divisao, id);
          if (!result) return error("Divisão não encontrada", 404);
          return json(result);
        } catch (e: any) {
          if (e.message.includes("UNIQUE")) return error("Divisão já existe", 400);
          throw e;
        }
      })();
    }
    if (method === "DELETE") {
      getDb().query("DELETE FROM tb_divisoes WHERE id_divisao = ?").run(id);
      return json(null, 204);
    }
  }

  return null;
}
