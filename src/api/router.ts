import { getDb } from "../db";
import { unidadesRoutes } from "./unidades";
import { areasRoutes } from "./areas";
import { divisoesRoutes } from "./divisoes";
import { gerentesRoutes } from "./gerentes";
import { projetosRoutes } from "./projetos";
import { riscosRoutes } from "./riscos";
import { riscosPadraoRoutes } from "./riscos-padrao";
import { situacoesRoutes } from "./situacoes";
import { analisesRoutes } from "./analises";
import { estrategiasRoutes } from "./estrategias";
import { escoposRoutes } from "./escopos";
import { fontesRoutes } from "./fontes";
import { categoriasRoutes } from "./categorias";

export function json(data: any, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export function error(message: string, status = 400): Response {
  return json({ error: message }, status);
}

export async function parseBody(req: Request): Promise<any> {
  try {
    return await req.json();
  } catch {
    return {};
  }
}

export async function handleApi(req: Request, url: URL): Promise<Response> {
  const method = req.method;
  const path = url.pathname;

  try {
    const routes = [
      unidadesRoutes,
      areasRoutes,
      divisoesRoutes,
      gerentesRoutes,
      projetosRoutes,
      riscosRoutes,
      riscosPadraoRoutes,
      situacoesRoutes,
      analisesRoutes,
      estrategiasRoutes,
      escoposRoutes,
      fontesRoutes,
      categoriasRoutes,
    ];

    for (const route of routes) {
      const result = route(method, path, url, req);
      if (result) return result;
    }

    return error("Rota não encontrada", 404);
  } catch (e: any) {
    console.error("API Error:", e);
    return error(e.message || "Erro interno do servidor", 500);
  }
}
