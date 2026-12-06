// Cola de publicaciones programadas guardada en posts.json.
import fs from "node:fs/promises";
import { publishPost } from "./instagram.js";
import { config } from "./config.js";

export const QUEUE_FILE = new URL("../posts.json", import.meta.url);

export async function loadQueue() {
  try {
    return JSON.parse(await fs.readFile(QUEUE_FILE, "utf8"));
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw new Error(`posts.json no es un JSON válido: ${err.message}`);
  }
}

export async function saveQueue(queue) {
  await fs.writeFile(QUEUE_FILE, JSON.stringify(queue, null, 2) + "\n");
}

let running = false;

// Publica todo lo que esté pendiente y cuya hora ya haya llegado.
export async function runDuePosts(now = new Date()) {
  if (running) return; // evita dos ejecuciones a la vez
  running = true;
  try {
    const queue = await loadQueue();
    let changed = false;

    for (const post of queue) {
      if (post.status !== "pending") continue;
      if (new Date(post.publishAt) > now) continue;

      try {
        const result = await publishPost(post);
        console.log(`Publicado "${post.id}" → media ${result.id}`);
        if (!config.dryRun) {
          post.status = "published";
          post.mediaId = result.id;
          post.publishedAt = new Date().toISOString();
          changed = true;
        }
      } catch (err) {
        console.error(`Error publicando "${post.id}":`, err.message);
        post.status = "error";
        post.error = err.message;
        changed = true;
      }
    }

    if (changed) await saveQueue(queue);
  } finally {
    running = false;
  }
}

export function startScheduler() {
  const tick = () => runDuePosts().catch((err) => console.error("Scheduler:", err.message));
  tick();
  return setInterval(tick, config.schedulerIntervalSec * 1000);
}
