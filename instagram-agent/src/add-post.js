// Añade una publicación a la cola (posts.json), con texto escrito por ti o generado por IA.
//
// Ejemplos:
//   npm run add -- --type image --media https://.../foto.jpg --at "2026-12-10 18:00" --idea "5 herramientas de IA gratis"
//   npm run add -- --type carousel --media https://.../1.jpg --media https://.../2.jpg --at "2026-12-11 12:00" --caption "Mi texto"
//   npm run add -- --type reel --media https://.../video.mp4 --at "2026-12-12 20:00" --idea "Cómo funciona ChatGPT en 30s"
import { parseArgs } from "node:util";
import crypto from "node:crypto";
import { loadQueue, saveQueue } from "./scheduler.js";

const { values } = parseArgs({
  options: {
    type: { type: "string", default: "image" },
    media: { type: "string", multiple: true },
    at: { type: "string" },
    caption: { type: "string" },
    idea: { type: "string" },
  },
});

function fail(msg) {
  console.error(`Error: ${msg}`);
  process.exit(1);
}

if (!["image", "reel", "carousel"].includes(values.type)) fail("--type debe ser image, reel o carousel");
if (!values.media?.length) fail("falta --media con la URL pública de la imagen o el vídeo");
if (!values.media.every((u) => u.startsWith("https://"))) fail("las URLs de --media deben empezar por https://");
if (!values.at) fail('falta --at con la fecha y hora, por ejemplo "2026-12-10 18:00"');
if (!values.caption && !values.idea) fail("pon --caption con tu texto o --idea para que lo escriba la IA");

const publishAt = new Date(values.at.replace(" ", "T"));
if (Number.isNaN(publishAt.getTime())) fail(`no entiendo la fecha "${values.at}"`);

let caption = values.caption;
if (!caption) {
  const { generateCaption } = await import("./ai.js");
  console.log("Generando el texto con IA...");
  caption = await generateCaption({
    idea: values.idea,
    imageUrl: values.type === "reel" ? undefined : values.media[0],
  });
}

const post = {
  id: crypto.randomUUID().slice(0, 8),
  type: values.type,
  media: values.type === "carousel" ? values.media : values.media[0],
  caption,
  publishAt: publishAt.toISOString(),
  status: "pending",
};

const queue = await loadQueue();
queue.push(post);
await saveQueue(queue);

console.log(`\nAñadido a la cola (id ${post.id}) para ${publishAt.toLocaleString("es-ES")}:\n`);
console.log(caption);
console.log("\nPuedes editar el texto en posts.json antes de que se publique.");
