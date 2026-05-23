import { getDb } from "./db";
import { handleApi } from "./api/router";

const PORT = Number(process.env.PORT) || 3456;
const isDev = process.env.NODE_ENV !== "production";

const server = Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);

    if (url.pathname.startsWith("/api/")) {
      return handleApi(req, url);
    }

    if (isDev && (url.pathname.endsWith(".tsx") || url.pathname.endsWith(".ts"))) {
      return handleTsx(url);
    }

    return handleStatic(url);
  },
});

async function handleTsx(url: URL): Promise<Response> {
  try {
    const filepath = `src/frontend${url.pathname}`;
    const result = await Bun.build({
      entrypoints: [filepath],
      target: "browser",
      minify: false,
      sourcemap: "external",
    });

    if (result.outputs.length > 0) {
      return new Response(result.outputs[0], {
        headers: { "Content-Type": "application/javascript" },
      });
    }
  } catch (e: any) {
    return new Response(`/* Build error: ${e.message} */`, {
      headers: { "Content-Type": "application/javascript" },
    });
  }
  return new Response("/* Not found */", { status: 404, headers: { "Content-Type": "application/javascript" } });
}

async function handleStatic(url: URL): Promise<Response> {
  const filepath = url.pathname === "/" ? "/index.html" : url.pathname;

  if (filepath === "/styles.css") {
    const built = Bun.file("src/frontend/dist-styles.css");
    if (await built.exists()) {
      return new Response(built, { headers: { "Content-Type": "text/css" } });
    }
  }

  const dirs = ["dist", "src/frontend"];
  for (const dir of dirs) {
    try {
      const file = Bun.file(`${dir}${filepath}`);
      if (await file.exists()) {
        return new Response(file, {
          headers: { "Content-Type": getContentType(filepath) },
        });
      }
    } catch {}
  }

  for (const dir of dirs) {
    try {
      const file = Bun.file(`${dir}/index.html`);
      if (await file.exists()) {
        return new Response(file, { headers: { "Content-Type": "text/html" } });
      }
    } catch {}
  }

  return new Response("Not found", { status: 404 });
}

function getContentType(path: string): string {
  if (path.endsWith(".html")) return "text/html";
  if (path.endsWith(".css")) return "text/css";
  if (path.endsWith(".js")) return "application/javascript";
  if (path.endsWith(".tsx") || path.endsWith(".ts")) return "application/javascript";
  if (path.endsWith(".json")) return "application/json";
  if (path.endsWith(".svg")) return "image/svg+xml";
  if (path.endsWith(".png")) return "image/png";
  return "text/plain";
}

console.log(`Riskfy server running at http://localhost:${PORT} (${isDev ? "dev" : "prod"})`);
