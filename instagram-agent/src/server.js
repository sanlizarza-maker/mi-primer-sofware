// Servidor: recibe los webhooks de Instagram (comentarios) y ejecuta la cola de publicaciones.
import http from "node:http";
import crypto from "node:crypto";
import { config, assertInstagramConfig } from "./config.js";
import { handleComment } from "./comments.js";
import { startScheduler } from "./scheduler.js";

assertInstagramConfig();

// Comprueba que el webhook viene de verdad de Meta (firma HMAC con el App Secret).
function validSignature(rawBody, header) {
  if (!header?.startsWith("sha256=")) return false;
  const expected = crypto.createHmac("sha256", config.metaAppSecret).update(rawBody).digest("hex");
  const given = header.slice("sha256=".length);
  return given.length === expected.length && crypto.timingSafeEqual(Buffer.from(given), Buffer.from(expected));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === "/health") {
    res.writeHead(200).end("ok");
    return;
  }

  if (url.pathname !== "/webhook") {
    res.writeHead(404).end();
    return;
  }

  // 1) Verificación inicial que hace Meta al configurar el webhook.
  if (req.method === "GET") {
    const ok =
      url.searchParams.get("hub.mode") === "subscribe" &&
      url.searchParams.get("hub.verify_token") === config.webhookVerifyToken;
    if (ok) res.writeHead(200).end(url.searchParams.get("hub.challenge"));
    else res.writeHead(403).end();
    return;
  }

  // 2) Notificaciones de comentarios nuevos.
  if (req.method === "POST") {
    const raw = await readBody(req);
    if (!validSignature(raw, req.headers["x-hub-signature-256"])) {
      res.writeHead(401).end();
      return;
    }
    // Responder rápido a Meta; el trabajo se hace después.
    res.writeHead(200).end("EVENT_RECEIVED");

    let payload;
    try {
      payload = JSON.parse(raw.toString("utf8"));
    } catch {
      return;
    }
    if (payload.object !== "instagram") return;

    for (const entry of payload.entry || []) {
      for (const change of entry.changes || []) {
        if (change.field === "comments") {
          handleComment(change.value).catch((err) => console.error("Error con comentario:", err.message));
        }
      }
    }
    return;
  }

  res.writeHead(405).end();
});

server.listen(config.port, () => {
  console.log(`Agente de Instagram escuchando en el puerto ${config.port}`);
  console.log(config.dryRun ? "MODO PRUEBA (DRY_RUN): no se publicará ni responderá nada de verdad." : "MODO REAL: activo.");
  startScheduler();
});
