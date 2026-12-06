// Lógica de qué hacer cuando llega un comentario nuevo.
import { decideCommentAction } from "./ai.js";
import { getMediaCaption, replyToComment, hideComment } from "./instagram.js";
import { config } from "./config.js";

const seen = new Set(); // evita procesar dos veces el mismo comentario (Meta a veces reenvía)
const replyTimes = []; // marcas de tiempo de respuestas, para el límite por hora
const captionCache = new Map();

function underHourlyLimit() {
  const hourAgo = Date.now() - 60 * 60 * 1000;
  while (replyTimes.length && replyTimes[0] < hourAgo) replyTimes.shift();
  return replyTimes.length < config.maxRepliesPerHour;
}

async function captionFor(mediaId) {
  if (!mediaId) return "";
  if (!captionCache.has(mediaId)) {
    captionCache.set(mediaId, await getMediaCaption(mediaId).catch(() => ""));
  }
  return captionCache.get(mediaId);
}

/**
 * value = objeto "comments" del webhook de Instagram:
 * { id, text, from: { id, username }, media: { id }, parent_id? }
 */
export async function handleComment(value) {
  const commentId = value.id;
  const from = value.from || {};

  if (!commentId || !value.text) return;
  if (seen.has(commentId)) return;
  seen.add(commentId);
  if (seen.size > 5000) seen.delete(seen.values().next().value);

  // No contestarse a sí mismo (si no, el agente respondería a sus propias respuestas).
  if (from.id === config.igUserId) return;

  const postCaption = await captionFor(value.media?.id);
  const decision = await decideCommentAction({ username: from.username || "usuario", text: value.text, postCaption });
  console.log(`Comentario de @${from.username}: "${value.text}" → ${decision.action} (${decision.reason})`);

  if (decision.action === "hide") {
    await hideComment(commentId);
  } else if (decision.action === "reply" && decision.reply) {
    if (!underHourlyLimit()) {
      console.warn("Límite de respuestas por hora alcanzado; no respondo este comentario.");
      return;
    }
    replyTimes.push(Date.now());
    await replyToComment(commentId, decision.reply);
  }
}
