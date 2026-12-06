// Cliente mínimo de la Instagram Graph API (cuentas profesionales vinculadas a Facebook).
import { config } from "./config.js";

const BASE = `https://graph.facebook.com/${config.graphVersion}`;

async function graph(method, path, params = {}) {
  const url = new URL(`${BASE}/${path}`);
  const body = new URLSearchParams({ ...params, access_token: config.igAccessToken });

  let res;
  if (method === "GET") {
    for (const [k, v] of body) url.searchParams.set(k, v);
    res = await fetch(url);
  } else {
    res = await fetch(url, { method, body });
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.error) {
    const msg = data.error?.message || `HTTP ${res.status}`;
    throw new Error(`Instagram API (${method} ${path}): ${msg}`);
  }
  return data;
}

// ---------- Comentarios ----------

export async function getMediaCaption(mediaId) {
  const data = await graph("GET", mediaId, { fields: "caption" });
  return data.caption || "";
}

export async function replyToComment(commentId, message) {
  if (config.dryRun) {
    console.log(`[DRY_RUN] Respondería al comentario ${commentId}: "${message}"`);
    return { id: "dry-run" };
  }
  return graph("POST", `${commentId}/replies`, { message });
}

export async function hideComment(commentId) {
  if (config.dryRun) {
    console.log(`[DRY_RUN] Ocultaría el comentario ${commentId}`);
    return { success: true };
  }
  return graph("POST", commentId, { hide: "true" });
}

// ---------- Publicaciones ----------
// Instagram exige que la imagen/vídeo esté en una URL pública (https).

async function waitUntilReady(containerId, { tries = 30, delayMs = 5000 } = {}) {
  for (let i = 0; i < tries; i++) {
    const { status_code } = await graph("GET", containerId, { fields: "status_code" });
    if (status_code === "FINISHED") return;
    if (status_code === "ERROR" || status_code === "EXPIRED") {
      throw new Error(`El contenedor ${containerId} terminó con estado ${status_code}`);
    }
    await new Promise((r) => setTimeout(r, delayMs));
  }
  throw new Error(`El contenedor ${containerId} no estuvo listo a tiempo`);
}

/**
 * Publica un post.
 * post.type: "image" | "reel" | "carousel"
 * post.media: URL (image/reel) o lista de URLs (carousel; imágenes)
 */
export async function publishPost(post) {
  const ig = config.igUserId;

  if (config.dryRun) {
    console.log(`[DRY_RUN] Publicaría un ${post.type}:`, post.media, "\n  Texto:", post.caption);
    return { id: "dry-run" };
  }

  let containerId;
  if (post.type === "image") {
    ({ id: containerId } = await graph("POST", `${ig}/media`, { image_url: post.media, caption: post.caption }));
  } else if (post.type === "reel") {
    ({ id: containerId } = await graph("POST", `${ig}/media`, {
      media_type: "REELS",
      video_url: post.media,
      caption: post.caption,
    }));
  } else if (post.type === "carousel") {
    if (!Array.isArray(post.media) || post.media.length < 2) {
      throw new Error("Un carrusel necesita al menos 2 imágenes en 'media'");
    }
    const children = [];
    for (const url of post.media) {
      const { id } = await graph("POST", `${ig}/media`, { image_url: url, is_carousel_item: "true" });
      children.push(id);
    }
    ({ id: containerId } = await graph("POST", `${ig}/media`, {
      media_type: "CAROUSEL",
      children: children.join(","),
      caption: post.caption,
    }));
  } else {
    throw new Error(`Tipo de post desconocido: ${post.type}`);
  }

  await waitUntilReady(containerId);
  return graph("POST", `${ig}/media_publish`, { creation_id: containerId });
}
