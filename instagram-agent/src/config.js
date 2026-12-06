// Configuración leída de variables de entorno (archivo .env).
// Arranca con: npm start   (equivale a: node --env-file=.env src/server.js)

const env = process.env;

export const config = {
  // Instagram / Meta
  igUserId: env.IG_USER_ID,
  igAccessToken: env.IG_ACCESS_TOKEN,
  metaAppSecret: env.META_APP_SECRET,
  webhookVerifyToken: env.WEBHOOK_VERIFY_TOKEN,
  graphVersion: env.GRAPH_API_VERSION || "v23.0",

  // Servidor
  port: Number(env.PORT || 3000),

  // Seguridad: con DRY_RUN=true el agente solo muestra lo que haría, sin tocar Instagram.
  dryRun: (env.DRY_RUN ?? "true").toLowerCase() !== "false",

  // Límite de respuestas automáticas por hora (para no parecer spam).
  maxRepliesPerHour: Number(env.MAX_REPLIES_PER_HOUR || 30),

  // Cada cuántos segundos revisa la cola de publicaciones programadas.
  schedulerIntervalSec: Number(env.SCHEDULER_INTERVAL_SEC || 60),

  // Personalidad de la cuenta (cómo habla el agente).
  brandVoice:
    env.BRAND_VOICE ||
    "Cuenta de Instagram sobre inteligencia artificial: noticias, herramientas y tutoriales explicados de forma clara. " +
      "Tono cercano, entusiasta pero honesto, en español. Nada de exagerar ni prometer cosas que la IA no hace.",
};

// Comprueba que están las variables que hacen falta para hablar con Instagram.
export function assertInstagramConfig() {
  const missing = ["IG_USER_ID", "IG_ACCESS_TOKEN", "META_APP_SECRET", "WEBHOOK_VERIFY_TOKEN"].filter((n) => !env[n]);
  if (missing.length) {
    throw new Error(`Faltan variables en tu .env: ${missing.join(", ")} (mira .env.example)`);
  }
}
