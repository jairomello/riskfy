import { getDb } from "../db";
import { json, error, parseBody } from "./router";

export function gerentesRoutes(method: string, path: string, url: URL, req: Request): Response | Promise<Response> | null {
  if (path === "/api/gerentes" && method === "GET") {
    const rows = getDb().query("SELECT * FROM tb_gerentes ORDER BY nome_gerente").all();
    return json(rows);
  }

  if (path === "/api/gerentes" && method === "POST") {
    return (async () => {
      const body = await parseBody(req);
      if (!body.nome_gerente) return error("nome_gerente é obrigatório");
      try {
        const result = getDb().query("INSERT INTO tb_gerentes (nome_gerente, email_gerente) VALUES (?, ?) RETURNING *").get(body.nome_gerente, body.email_gerente || null);
        return json(result, 201);
      } catch (e: any) {
        if (e.message.includes("UNIQUE")) return error("Gerente já existe", 400);
        throw e;
      }
    })();
  }

  const matchId = path.match(/^\/api\/gerentes\/(\d+)$/);
  if (matchId) {
    const id = parseInt(matchId[1]);
    if (method === "GET") {
      const row = getDb().query("SELECT * FROM tb_gerentes WHERE id_gerente = ?").get(id);
      if (!row) return error("Gerente não encontrado", 404);
      return json(row);
    }
    if (method === "PUT") {
      return (async () => {
        const body = await parseBody(req);
        if (!body.nome_gerente) return error("nome_gerente é obrigatório");
        try {
          const result = getDb().query("UPDATE tb_gerentes SET nome_gerente = ?, email_gerente = ? WHERE id_gerente = ? RETURNING *").get(body.nome_gerente, body.email_gerente || null, id);
          if (!result) return error("Gerente não encontrado", 404);
          return json(result);
        } catch (e: any) {
          if (e.message.includes("UNIQUE")) return error("Gerente já existe", 400);
          throw e;
        }
      })();
    }
    if (method === "DELETE") {
      getDb().query("DELETE FROM tb_gerentes WHERE id_gerente = ?").run(id);
      return json(null, 204);
    }
  }

  return null;
}
