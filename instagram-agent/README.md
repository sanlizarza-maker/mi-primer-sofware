# Agente de Instagram 🤖

Hace dos cosas en tu cuenta de Instagram (sobre IA):

1. **Responde comentarios con IA (Claude).** Contesta preguntas con el tono de tu cuenta, oculta spam y estafas e ignora lo que no necesita respuesta.
2. **Publica posts programados** (imágenes, carruseles y reels). Si quieres, la IA te escribe el texto con hashtags.

Por seguridad arranca en **modo prueba** (`DRY_RUN=true`): muestra lo que haría pero no toca tu cuenta.

---

## 1. Lo que necesitas (una sola vez)

### a) App de Meta y token
1. Entra en <https://developers.facebook.com> → **Mis apps** → **Crear app** → tipo **Empresa**.
2. Añade el producto **Instagram** (la opción "API con inicio de sesión de Facebook").
3. En **Configuración → Básica** copia el **App Secret** → `META_APP_SECRET`.
4. Con el **Explorador de la API Graph** (<https://developers.facebook.com/tools/explorer>) genera un token con estos permisos:
   `instagram_basic`, `instagram_manage_comments`, `instagram_content_publish`, `pages_show_list`, `pages_read_engagement`.
5. Conviértelo en un **token de larga duración** (dura unos 60 días, después hay que renovarlo) → `IG_ACCESS_TOKEN`.
6. Para sacar tu `IG_USER_ID`, en el mismo explorador ejecuta:
   `me/accounts?fields=instagram_business_account` → el número de `instagram_business_account.id`.

> Mientras la app esté en **modo desarrollo** solo funciona con tu propia cuenta, y eso es suficiente para empezar. Si Meta te pide **revisión de la app** para algún permiso, hay que pasarla (tarda días).

### b) Clave de Claude
Crea una API key en <https://platform.claude.com> → `ANTHROPIC_API_KEY`. Se paga por uso. Responder un comentario cuesta una fracción de céntimo.

### c) Configura
```bash
cd instagram-agent
npm install
cp .env.example .env    # y rellena los valores
```

---

## 2. Responder comentarios

El agente tiene que estar en un servidor con una URL pública **https**, porque Meta le avisa de cada comentario nuevo mediante un *webhook*.

1. Arranca el servidor: `npm start`
2. Súbelo a un hosting que soporte Node.js (Render, Railway, Fly.io…) o, para probar desde tu ordenador, usa un túnel como `ngrok http 3000`.
3. En tu app de Meta → **Webhooks** → objeto **Instagram**:
   - URL de callback: `https://TU-DOMINIO/webhook`
   - Token de verificación: el mismo que pusiste en `WEBHOOK_VERIFY_TOKEN`
   - Suscríbete al campo **comments**.
4. Comenta en uno de tus posts desde otra cuenta y mira el log. En modo prueba verás `[DRY_RUN] Respondería...`.
5. Cuando te guste lo que responde, pon `DRY_RUN=false` en `.env` y reinicia.

Para cambiar cómo habla, edita `BRAND_VOICE` en `.env`. Las reglas completas están en `src/ai.js`.

**Protecciones incluidas:** no se responde a sí mismo, no procesa dos veces el mismo comentario, límite de respuestas por hora (`MAX_REPLIES_PER_HOUR`) y comprueba la firma de Meta para que nadie pueda hacerse pasar por Instagram.

---

## 3. Programar publicaciones

Las imágenes y vídeos tienen que estar en una **URL pública https** (Instagram los descarga de ahí). Por ejemplo, súbelos a Cloudinary, a un bucket público o a tu propio hosting.

```bash
# Con texto escrito por la IA:
npm run add -- --type image --media https://.../foto.jpg --at "2026-12-10 18:00" --idea "5 herramientas de IA gratis para estudiar"

# Carrusel con tu propio texto:
npm run add -- --type carousel --media https://.../1.jpg --media https://.../2.jpg --at "2026-12-11 12:00" --caption "Mi texto #ia"

# Reel:
npm run add -- --type reel --media https://.../video.mp4 --at "2026-12-12 20:00" --idea "Qué es un agente de IA en 30 segundos"
```

Los posts se guardan en `posts.json`. Puedes revisar y editar el texto ahí antes de que salgan. Con `npm start` en marcha, el agente revisa la cola cada minuto y publica lo que toque. Cada post termina con estado `published` o, si algo falla, `error` y el motivo.

Instagram permite unas 50 publicaciones por API cada 24 h.

---

## 4. Pruebas

```bash
npm test
```
Simulan Instagram y Claude, así que no necesitan claves ni tocan tu cuenta.

## Limitaciones (para ser claros)
- El token de Meta caduca más o menos cada 60 días y hay que renovarlo a mano.
- `posts.json` es un archivo local: si tu hosting borra el disco al reiniciar, perderás la cola. Para algo serio conviene una base de datos.
- La IA puede equivocarse. Revisa los primeros días en modo prueba antes de activarla.
