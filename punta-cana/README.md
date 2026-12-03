# Punta Cana: Calle y Playa

Juego 3D de mundo abierto que corre en el navegador (Three.js). Es un juego original del género de acción urbana, ambientado en Punta Cana.

## Cómo jugar
1. Abre `index.html` en Chrome, Edge o Firefox (doble click funciona; no hace falta servidor).
2. Pulsa **JUGAR**. Necesitas teclado y ratón.
3. La primera vez sale un tráiler (se salta con cualquier tecla o tocando la pantalla; se puede volver a ver con **▶ Ver tráiler** en el menú).
4. Ve a la marca amarilla frente a la casa para empezar la historia.

## Multijugador con amigos
1. Publica el juego (por ejemplo en Netlify) para que todos abran la misma dirección.
2. Uno escribe su nombre y pulsa **Crear sala**: sale un código de 4 letras. Luego pulsa JUGAR.
3. Los demás escriben el código y pulsan **Unirme** (o abren el enlace de invitación que se copia desde la pausa).
4. En la pausa: **Ir con mis amigos** te lleva al lado del resto.

Se ven los demás jugadores con su nombre, sus carros, botes y avionetas, y los disparos. Se pueden hacer daño entre ellos y la hora del día es la misma para todos.
Limitaciones: la conexión es directa entre navegadores (WebRTC con el servidor gratuito de PeerJS); en algunas redes (datos móviles con NAT estricto, redes de empresa) puede no conectar. Los peatones, el tráfico, la policía y las misiones **no** se comparten: cada uno tiene los suyos. Máximo recomendado unas 8 personas, y quien creó la sala tiene que quedarse conectado.

## Qué tiene
- Protagonista: **Marcos «El Tiguere» Reyes** (gorra blanca, gafas oscuras y cadena de oro).
- Tráiler de presentación con tomas por la isla, textos y música.
- Ciudad con hoteles, torres de vidrio, casas de colores, playa con palmas y sombrillas, mar con olas, marina con yates y aeropuerto con techos de cana.
- Ciclo de día y noche (las ventanas y los postes se encienden de noche).
- Carros: Bugatta Veloce, Porsa Carrera 9T, Mustango GT500, Rango Royal, Ferrino Rosso, Lambora Toro, Aston Marlin, Tacona 4x4, taxis, sedanes, patrullas y patrullas SWAT. Se pueden robar. Concesionario con los deportivos.
- Manejo mejorado: nitro, derrapes con marcas en el asfalto, cambios de marcha en el sonido del motor, y una cámara que sigue el derrape.
- Locales en los que se puede **entrar**: colmados, súper, farmacia, bomba con tienda, casa de cambio (con guardia), joyería, banco y discoteca.
- Atracos (necesitas un arma de fuego; marca verde adentro, tecla G / botón ROBAR):
  - **Tiendas**: el cajero llena la bolsa mientras sigas adentro; si le apuntas, se apura.
  - **Banco del Este**: asaltas la ventanilla, taladras la puerta redonda de la bóveda, se abre y agarras el dinero de los carritos; después escapa. Hay guardias.
  - **Joyería Coral**: rompe las vitrinas una por una (suena la alarma).
  - **Club Medusa**: pista de baile con luces, DJ, barra y gente bailando; la caja fuerte está en la oficina del fondo y los de seguridad te atacan.
- La policía entra por la puerta de los locales para buscarte; los carros no caben.
- Semáforos que el tráfico respeta, bancos y zafacones en las aceras.
- Avioneta que despega, vuela y aterriza.
- Lanchas y motos acuáticas manejables en el muelle de la marina y en la playa, con olas y estela.
- Personajes con articulaciones (rodillas, codos), hombres y mujeres, ropa variada.
- Playa con bañistas: gente en traje de baño y bikini tomando sol en toallas o paseando por la orilla (huyen si hay tiros).
- Calidad Ultra / Alta con resplandor de luces (bloom), sombras finas y faros del carro de noche.
- Armas: puños, pistola, subfusil, escopeta y rifle, cada una con su modelo en la mano y rueda de armas para elegir. Armería para comprar armas, munición, chaleco y botiquín.
- Peatones que esquivan carros y huyen de los tiros (algunos están armados y responden), tráfico con IA.
- Policía más difícil: 5 estrellas, cortan el paso y hacen maniobra PIT, te buscan donde te vieron por última vez, barricadas (3+ estrellas), helicóptero que dispara (4+ estrellas, se puede derribar), patrullas SWAT y lanchas policiales en el mar.
- 8 misiones de historia (incluye el golpe al banco, la cacería de El Pinto y sobrevivir a 5 estrellas), dinero, guardado automático en el navegador.

## Controles
- **A pie:** WASD, Shift correr, Espacio saltar, click izq. disparar, click der. apuntar, **mantén Tab = rueda de armas** (mueve el ratón hacia el arma y suelta; el juego va en cámara lenta), 1-5 / rueda del ratón / Q-E cambiar rápido, R recargar, F subir/bajar, G robar (en una marca verde).
- **Carro:** W/S acelerar/frenar, A/D girar, Espacio freno de mano, Shift nitro, H bocina.
- **Avioneta:** W/S motor, ↑/↓ nariz, A/D inclinar, Q/E timón, Espacio frenos.
- **Bote / moto acuática:** igual que el carro. Solo te puedes bajar cerca del muelle o de la orilla.
- **Celular (pantalla táctil):** teléfono horizontal. Lado izquierdo = joystick para moverte, arrastrar en el lado derecho = mirar, botones en pantalla según el modo (a pie, carro, bote, avioneta). Toca ⇄ para la siguiente arma o mantenlo y arrastra para abrir la rueda de armas.
- **GPS:** abre el mapa (M o botón MAPA; el juego se pausa) y toca o haz clic donde quieras ir. Sale una ruta morada por las calles en el minimapa y la flecha de arriba te dice hacia dónde doblar y cuántos metros faltan. Sin destino marcado, la ruta amarilla va a tu objetivo.
- **Otros:** M mapa, T adelantar la hora, N silenciar, Esc pausa.

## Desarrollo
```
npm install
npm run build   # genera game.js a partir de src/
```
