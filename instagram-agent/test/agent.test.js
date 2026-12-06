// Pruebas sin red: se simulan Instagram y la API de Claude reemplazando fetch.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs/promises";

process.env.IG_USER_ID = "111";
process.env.IG_ACCESS_TOKEN = "token-de-prueba";
process.env.META_APP_SECRET = "secreto";
process.env.WEBHOOK_VERIFY_TOKEN = "verificar";
process.env.ANTHROPIC_API_KEY = "sk-ant-prueba";
process.env.DRY_RUN = "false";
process.env.PORT = "38123";
process.env.SCHEDULER_INTERVAL_SEC = "3600";

const calls = []; // peticiones que el agente hace a Instagram
let nextAiDecision;
const realFetch = globalThis.fetch;

globalThis.fetch = async (input, init = {}) => {
  const url = typeof input === "string" ? input : input.url ?? String(input);

  if (url.startsWith("http://localhost")) return realFetch(input, init);

  if (url.includes("api.anthropic.com")) {
    const body = JSON.parse(init.body);
    calls.push({ to: "claude", body });
    return new Response(
      JSON.stringify({
        id: "msg_1",
        type: "message",
        role: "assistant",
        model: body.model,
        stop_reason: "end_turn",
        content: [{ type: "text", text: JSON.stringify(nextAiDecision) }],
        usage: { input_tokens: 10, output_tokens: 10 },
      }),
      { status: 200, headers: { "content-type": "application/json" } },
    );
  }

  if (url.includes("graph.facebook.com")) {
    const u = new URL(url);
    const params = init.body ? Object.fromEntries(new URLSearchParams(init.body)) : Object.fromEntries(u.searchParams);
    calls.push({ to: "instagram", method: init.method || "GET", path: u.pathname, params });
    if (u.searchParams.get("fields") === "caption") return Response.json({ caption: "Las 5 mejores IAs de 2026" });
    if (u.searchParams.get("fields") === "status_code") return Response.json({ status_code: "FINISHED" });
    if (u.pathname.endsWith("/media")) return Response.json({ id: "container-1" });
    if (u.pathname.endsWith("/media_publish")) return Response.json({ id: "media-99" });
    return Response.json({ id: "ok", success: true });
  }

  throw new Error(`fetch inesperado: ${url}`);
};

const queueFile = new URL("../posts.json", import.meta.url);
let originalQueue;

before(async () => {
  originalQueue = await fs.readFile(queueFile, "utf8").catch(() => "[]");
  await import("../src/server.js");
  await new Promise((r) => setTimeout(r, 200));
});

after(async () => {
  await fs.writeFile(queueFile, originalQueue);
  setImmediate(() => process.exit(0));
});

const BASE = "http://localhost:38123";

function sign(body) {
  return "sha256=" + crypto.createHmac("sha256", "secreto").update(body).digest("hex");
}

async function sendComment(value) {
  const body = JSON.stringify({ object: "instagram", entry: [{ id: "111", changes: [{ field: "comments", value }] }] });
  const res = await realFetch(`${BASE}/webhook`, {
    method: "POST",
    headers: { "x-hub-signature-256": sign(body), "content-type": "application/json" },
    body,
  });
  await new Promise((r) => setTimeout(r, 150));
  return res;
}

test("verificación del webhook de Meta", async () => {
  const ok = await realFetch(`${BASE}/webhook?hub.mode=subscribe&hub.verify_token=verificar&hub.challenge=abc`);
  assert.equal(ok.status, 200);
  assert.equal(await ok.text(), "abc");
  const bad = await realFetch(`${BASE}/webhook?hub.mode=subscribe&hub.verify_token=mal&hub.challenge=abc`);
  assert.equal(bad.status, 403);
});

test("rechaza webhooks con firma falsa", async () => {
  const res = await realFetch(`${BASE}/webhook`, {
    method: "POST",
    headers: { "x-hub-signature-256": "sha256=" + "0".repeat(64) },
    body: "{}",
  });
  assert.equal(res.status, 401);
});

test("responde a un comentario normal", async () => {
  calls.length = 0;
  nextAiDecision = { action: "reply", reply: "¡Gracias! La 3 es mi favorita 🤖", reason: "pregunta" };
  const res = await sendComment({ id: "c1", text: "¿Cuál recomiendas?", from: { id: "222", username: "ana" }, media: { id: "m1" } });
  assert.equal(res.status, 200);

  const ai = calls.find((c) => c.to === "claude");
  assert.ok(ai, "debería consultar a la IA");
  assert.equal(ai.body.model, "claude-opus-5-5");
  assert.match(ai.body.messages[0].content, /Las 5 mejores IAs de 2026/);

  const reply = calls.find((c) => c.to === "instagram" && c.path.endsWith("/c1/replies"));
  assert.ok(reply, "debería responder en Instagram");
  assert.equal(reply.params.message, "¡Gracias! La 3 es mi favorita 🤖");
});

test("oculta spam", async () => {
  calls.length = 0;
  nextAiDecision = { action: "hide", reply: "", reason: "estafa cripto" };
  await sendComment({ id: "c2", text: "Gana 5000€ al día con cripto, mira mi perfil", from: { id: "333", username: "bot" }, media: { id: "m1" } });
  const hide = calls.find((c) => c.to === "instagram" && c.path.endsWith("/c2") && c.params.hide === "true");
  assert.ok(hide, "debería ocultar el comentario");
});

test("no se responde a sí mismo ni repite comentarios", async () => {
  calls.length = 0;
  nextAiDecision = { action: "reply", reply: "x", reason: "x" };
  await sendComment({ id: "c3", text: "Mi propia respuesta", from: { id: "111", username: "yo" }, media: { id: "m1" } });
  await sendComment({ id: "c1", text: "¿Cuál recomiendas?", from: { id: "222", username: "ana" }, media: { id: "m1" } });
  assert.equal(calls.length, 0);
});

test("publica los posts programados cuya hora ha llegado", async () => {
  const { runDuePosts, loadQueue, saveQueue } = await import("../src/scheduler.js");
  await saveQueue([
    { id: "a", type: "image", media: "https://x.com/a.jpg", caption: "Hola", publishAt: "2020-01-01T00:00:00Z", status: "pending" },
    { id: "b", type: "image", media: "https://x.com/b.jpg", caption: "Futuro", publishAt: "2999-01-01T00:00:00Z", status: "pending" },
  ]);
  calls.length = 0;
  await runDuePosts();

  const q = await loadQueue();
  assert.equal(q[0].status, "published");
  assert.equal(q[0].mediaId, "media-99");
  assert.equal(q[1].status, "pending");
  assert.ok(calls.some((c) => c.path.endsWith("/111/media") && c.params.image_url === "https://x.com/a.jpg"));
  assert.ok(calls.some((c) => c.path.endsWith("/111/media_publish") && c.params.creation_id === "container-1"));
});
