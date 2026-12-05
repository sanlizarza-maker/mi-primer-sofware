# Punta Cana: Calle y Playa

Juego 3D de mundo abierto que corre en el navegador (Three.js). Es un juego original del género de acción urbana, ambientado en Punta Cana.

## Cómo jugar
1. Abre `index.html` en Chrome, Edge o Firefox (doble click funciona; no hace falta servidor).
2. Pulsa **JUGAR**. Necesitas teclado y ratón.
3. La primera vez sale un tráiler (se salta con cualquier tecla o tocando la pantalla; se puede volver a ver con **▶ Ver tráiler** en el menú).
4. Ve a la marca amarilla frente a la casa para empezar la historia.

## Multijugador
- **🌐 Jugar online**: entra a la partida pública con cualquiera que esté jugando en ese momento (no hace falta código). Si no hay nadie, tú abres la partida y los demás van apareciendo. Si se llena (8 jugadores), te manda a la siguiente.
- **Sala privada**: uno pulsa **Crear sala** y les pasa el código de 4 letras (o el enlace de invitación que se copia desde la pausa); los demás ponen el código y pulsan **Unirme**.
- Se puede entrar o salir en cualquier momento, también desde la pausa sin volver al menú, y cada quien sigue con su propia partida guardada (dinero, misiones, armas).
- Si el que abrió la sala se va, otro jugador se queda con la sala automáticamente y los demás se reconectan solos (tarda unos 15-30 segundos).
- Pausa: lista de jugadores con **Ir con …** para aparecer al lado de cada amigo, chat y salir de la sala. En la computadora, **Y** abre el chat.
- Se ven los demás con su nombre, sus carros, motos, tanques (con la torreta), botes y avionetas, y los disparos. Se pueden hacer daño. La hora del día es la misma para todos.

Limitaciones: la conexión es directa entre navegadores (WebRTC) usando el servidor gratuito de PeerJS, que también trae servidores de retransmisión para redes difíciles; aun así, alguna red muy cerrada puede no conectar. Los peatones, el tráfico, la policía y las misiones **no** se comparten: cada uno tiene los suyos. Hay que abrir el juego publicado (por ejemplo en Netlify); dentro de la vista previa de Claude puede no conectar.

## Qué tiene
- **Gráficos nuevos (vegetación, agua y luz)**:
  - Árboles con hojas de verdad (copas hechas de racimos de hojas con transparencia) que se mueven con el viento, y **flamboyanes** con flores rojas.
  - Palmas con pencas de folíolos, tronco anillado y cocos.
  - **Hierba 3D** que crece en el césped alrededor del jugador y se mece con el viento (no en calidad Baja; en Media es más rala).
  - Césped con manchas más secas y más verdes (ya no es un verde plano) y colores menos chillones.
  - **Mar con ondas pequeñas** que reflejan el cielo y hacen brillar el sol sobre el agua.
  - **Destello del sol** en la cámara (Alta/Ultra), que se apaga si un edificio lo tapa.
  - En el celular (calidad Media), viñeta suave en los bordes.
- **HUD moderno**: minimapa cuadrado redondeado con borde fino, barras de vida y chaleco con brillo una al lado de la otra, velocímetro circular que se llena con la velocidad (se pone naranja con el nitro) y textos con letra más limpia.
- **Locales a pie de calle**: los edificios de la ciudad tienen tiendas a los lados de la puerta, con vidriera iluminada, toldo de rayas de colores y letrero (Colmado La Esquina, Farmacia Caribe, Barbería El Tíguere, Pica Pollo Don Luis…).
- **Carros con más detalle**: rines distintos según el carro (5 rayos dobles en los deportivos, 7 rayos en los sedanes, 6 gruesos en los todoterreno), tuercas, rines oscuros o dorados en los deportivos, parrilla en rejilla, faros antiniebla y difusor trasero.
- **Los carros aguantan más**: el tuyo recibe la mitad del daño y los demás un 30% menos.
- **Policía menos letal**: con 1 estrella los policías no disparan, guardan el arma y corren a esposarte («¡Alto!»). Desde 2 estrellas disparan, pero hacen menos daño que antes. Las patrullas iluminan la calle con luz roja y azul de verdad.
- **Correr**: más rápido (Shift o botón CORRER en el celular, que se queda activado) con animación de carrera: brazos doblados, más zancada y el cuerpo inclinado.
- **Tráfico más listo**: si hay un carro parado o chocado en su carril, los conductores esperan un momento, miran que no venga nadie y lo rebasan.
- **Entrar a los edificios**: casi todas las torres, hoteles, edificios y casas de la ciudad tienen puerta (F / botón ENTRAR). Las torres y hoteles tienen vestíbulo con recepción y **ascensor al penthouse** (vista al mar, cama para descansar); las casas tienen sala, cocina y cuarto con gente adentro. No se puede entrar con la policía detrás.
- **Golpe al Casino Caribe (con amigos)**: marca morada frente al casino. Funciona solo o con toda tu sala: entran al casino, hackean la bóveda (con más amigos en la marca va más rápido), agarran el dinero de los carritos y lo llevan al garaje. Es fácil: guardias flojitos y solo 2 estrellas. $60,000 para cada uno.
- **Llamada de voz con tus amigos** (tecla K o Teléfono → Llamada): cuando estás en una sala, hablas con todos por el micrófono. Muestra quién está hablando y se puede silenciar.
- **Policía nueva**: uniforme con gorra de visera y escudo, chaleco, placa, radio y cinturón; patrullas con barra de luces, letrero POLICÍA a los lados y defensa delantera. Disparan peor y hacen menos daño.
- **Manejo mejorado**: control de estabilidad, los carros ya no dan trompos al girar rápido, se enderezan solos al soltar el volante y el freno de mano derrapa de forma controlada.
- **Sensación de velocidad** (Alta/Ultra): desenfoque en los bordes de la pantalla a mucha velocidad o con nitro.
- **Teléfono** (tecla P o botón 📱): contactos (mecánico que te trae tus carros, taxi, helicóptero privado a tus islas, abogado que te quita estrellas por $2,500 cada una, mamá), mapa, misiones con GPS, banco, bienes raíces, clima y hora, y trucos (salud y chaleco, todas las armas, sin policía, sacar caza, jet, tanque, superdeportivo y más; no hay truco de dinero).
- **Islas privadas** al este de la costa, se compran desde el teléfono o caminando a su marca: **Cayo Arena** ($450,000, cabaña), **Isla Paraíso** ($1.2M, villa con piscina y helipuerto) e **Isla del Magnate** ($3M, mansión, piscina y pista de aterrizaje propia). Cada una tiene muelle y moto acuática gratis, y en ellas guardas la partida, duermes y sacas tus barcos y aviones.
- **Choques de verdad**: la carrocería se abolla donde pegas, los vidrios se rajan y en un choque fuerte de frente (o en moto) sales volando por el parabrisas.
- **Taller Turbo** (marca en la ciudad): reparar ($500), motor, frenos, suspensión y blindaje en 3 niveles, y 11 colores de pintura. Las mejoras se guardan en tus carros.
- **Más edificios**: ciudad más densa, más torres en el centro y la **Torre Caribe 360**, un rascacielos de vidrio torcido con aguja (edificio original del juego).
- Carros nuevos: **Supremo GT**, **Demonio SRT**, **Clase G 4x4** y el hiper eléctrico **Rimac Voltio**.
- **Caza Halcón F-X** ($1.5M en el hangar, o gratis en la base): postcombustión, tren de aterrizaje retráctil, cabina en primera persona, ametralladora y 4 misiles teledirigidos que se fijan en el objetivo. El jet privado también tiene tren y postcombustión.
- **Base militar mejorada**: pista propia, plataforma con refugio para los cazas del Escuadrón Halcón, torre de control, tanques de combustible y radar nuevos.
- **Comprar y vender propiedades** (se guarda con la partida):
  - **Casas** (marca verde con cartel SE VENDE; $⌂ en el mapa): Casa en Villa Verón ($15,000), Penthouse Torre Centro ($45,000), Villa Frente al Mar ($120,000) y Mansión Cap Cana ($300,000). En tu casa guardas la partida, duermes (salud llena) y sacas tus carros del garaje. Si te matan despiertas en tu casa más cercana. Se venden al 60%.
  - **Carros** en Supercarros (marca naranja en la puerta del concesionario): del Sedán ($9,000) al Bugatta Veloce ($240,000). Si llegas manejando un carro robado a la marca te lo compran barato (no aceptan patrullas ni militares).
  - **Aviones** en el Hangar Privado del aeropuerto (✈): Cessa 172, avioneta acrobática Xtra 300 (da vueltas completas y echa humo) y el **Jet Privado Learo 45** (432 km/h).
  - **Barcos** en la Marina Cap Cana: moto acuática, lancha, lancha rápida Cigarrette 42 y el **Yate de Lujo Bávaro 60**.
  - Tus vehículos no desaparecen; desde cada tienda (o tu casa, para los carros) los puedes **sacar o traer**, y **venderlos** al 60%.
- **Aviones más fáciles de manejar**: se nivelan solos cuando sueltas los controles, giran mejor, el motor responde más rápido y el aterrizaje perdona más (un aterrizaje duro daña el avión en vez de explotar).
- **Más vida**: 200 de salud (antes 100) que se recupera sola hasta la mitad si pasas 6 segundos sin recibir daño. La policía y sus helicópteros apuntan peor y hacen menos daño.
- **4 misiones nuevas** (12 en total): Entrega Aérea (soltar paquetes volando bajo), Escolta VIP (con emboscada), El Yate del Senador y Robo en la Base (robar un tanque).
- **Personas más realistas**: ojos, cejas, orejas, mandíbula, boca, manos con pulgar, zapatos redondeados, cinturón, cuello de polo y varios peinados (corto, rapado, rizado, largo, cola, moño). Sombra suave de contacto bajo personas y carros.
- **Base militar Costa Este** (esquina noroeste, ✪ en el mapa): muros con alambre de púas, portón con barrera, torres de vigilancia, hangares, cuarteles, helipuerto, radar y arsenal. Si entras, suena la alarma, te ponen 3 estrellas y los soldados disparan. Adentro hay **tanques** (la torreta sigue a la cámara, click = cañonazo que explota), **jeeps militares** y un arsenal con rifle, subfusil, escopeta, munición y chaleco.
- Carros nuevos: **McLara 720X**, **Volta Model E** (eléctrico, acelera muy rápido) y la **Moto Yamaja R6** (se inclina en las curvas). Todos los carros tienen interior visible con conductor, vidrios polarizados, luces LED, manijas cromadas y placas.
- Gráficos: cientos de árboles, arbustos y buganvilias, edificios con cornisas y franjas, ventanas con luz cálida de noche, círculos de luz bajo los postes y noches más claras.
- Edificios con relieve real (texturas con normal map y reflejos): ventanas hundidas con marco, muros cortina de vidrio con montantes, persianas en las casas, balcones con baranda de vidrio en los hoteles, vestíbulos de vidrio con marquesina, aires acondicionados, tinacos, antenas y paneles solares en las azoteas. Calles, aceras y césped con relieve, más nubes, imagen más nítida y corrección de color de cine. En **Ultra** se añade oclusión ambiental (sombras de contacto).
- Protagonista: **Marcos «El Tiguere» Reyes**, con camiseta marrón con estampado blanco, bermudas beige, zuecos azul marino con adornos de colores y flequillo.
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
- Armas: puños, pistola, subfusil, escopeta, rifle, **machete**, **francotirador** (mira con zoom), **lanzacohetes** (el cohete vuela y explota) y **granadas** (rebotan y explotan a los 2.5 s). Cada una con su modelo en la mano y rueda de armas para elegir. Armería para comprar armas, munición, chaleco y botiquín; la armería de la base militar regala francotirador, cohetes y granadas.
- Peatones que esquivan carros y huyen de los tiros (algunos están armados y responden), tráfico con IA.
- Policía más difícil: 5 estrellas, cortan el paso y hacen maniobra PIT, te buscan donde te vieron por última vez, barricadas (3+ estrellas), helicóptero que dispara (4+ estrellas, se puede derribar), patrullas SWAT y lanchas policiales en el mar.
- 17 misiones de historia en 2 capítulos (incluye el golpe al banco, la cacería de El Pinto y sobrevivir a 5 estrellas), dinero, guardado automático en el navegador.
- **Miami (nuevo):** al norte, cruzando la bahía por un **puente atirantado blanco** (sale de la calle de x = 150, pasa a 8 m sobre el agua, con pilón en Y de 78 m, cables y luces de neón). Es una ciudad pequeña de 12 cruces:
  - **Brickell:** rascacielos de vidrio verde-azulado con losas blancas de balcón en cada piso y coronas de luz; la **Torre Brisa** (190 m, escalonada, con aguja) y dos torres redondas frente a la bahía.
  - **Ocean Drive:** 7 hoteles Art Deco color pastel (viseras sobre las ventanas, ojos de buey, esquinas redondeadas, aleta central y letreros verticales de neón que brillan de noche), parque de palmas y la playa con casetas de salvavidas de colores, sombrillas, moto acuática y lancha.
  - Malecón con palmas y bancos, estacionamiento con superdeportivos y el letrero «Welcome to Miami».
  - **Se puede entrar a sus 28 edificios** (torres, hoteles y edificios de apartamentos, con F).
  - Tiene peatones, tráfico y semáforos propios. El mapa, el minimapa y el GPS llegan hasta Miami; la ruta cruza por el puente. El taxi del teléfono va a Ocean Drive y a Brickell.
  - La playa de Punta Cana sigue por la costa hasta Miami Beach, así que también se puede llegar caminando por la arena.
- **Capítulo 2 · Miami (nuevo):** al terminar las 12 misiones de Punta Cana empiezan 5 misiones más (17 en total):
  1. **Cruce a Miami:** cruza el puente con 3 estrellas y patrullas bloqueándolo, contra reloj.
  2. **Persecución en Brickell:** un Bugatta azul da dos vueltas por Miami y luego huye por el puente; hay que destruirlo.
  3. **Lancha de Contrabando:** recoge 5 paquetes que flotan en el mar con la lancha rápida mientras te persigue la Guardia Costera, y llévalos a la marina.
  4. **Halcón sobre la Bahía:** despega en un caza y hunde con misiles 4 yates del Rey frente a Miami Beach.
  5. **El Rey de Miami:** tiroteo contra su banda en Brickell y persecución de su camioneta dorada hasta el aeropuerto.
- **Presentación de cine en cada misión:** barras negras, la cámara gira alrededor del lugar y aparece el título con el capítulo y quién te da el trabajo (se salta con Espacio, Enter o tocando la pantalla).
- **Pantalla de resultados con medalla:** al terminar una misión se ve el tiempo, el daño recibido y los enemigos eliminados. Rápido y sin daño = **oro** (+25 % de pago), si no **plata** (+10 %) o **bronce**. Las medallas se guardan.
- **Reflejos realistas:** la pintura de los carros y el vidrio de los edificios reflejan el cielo, el suelo y siluetas de ciudad (de noche, ventanas encendidas), así los carros brillan con contraste en vez de verse lavados.
- **Barcos rehechos:** cascos con proa afilada y franjas pintadas que siguen su forma; el yate tiene salón y flybridge con ventanales oscuros corridos, techo rígido, arco de radar, ojos de buey, sofá, mesa y solárium; la lancha rápida tiene parabrisas envolvente, asientos baquet y dos motores cromados.
- **Botones para manejar:**
  - En el celular: pedales grandes **ACELERAR** y **FRENO**, freno de mano, nitro, claxon, **🔫 disparar desde el carro**, **🎥 cambiar cámara** y **👀 mirar atrás** (el joystick sigue sirviendo para girar).
  - En PC: al subirte a un vehículo aparece abajo un panel con las teclas (se puede hacer clic en ellas). **C** cambia la cámara (normal, lejana y delantera a ras del suelo), **B** mira hacia atrás y **clic** dispara por la ventanilla con la pistola o el subfusil.
- Cielo más azul caribeño, hierba que ya no se ve negra a contraluz, tumbonas de playa con respaldo, patas y toalla, y personas con torso y cadera con forma (cintura, pecho y hombros), codos y rodillas redondeados.
- Sol caribeño más fuerte con sombras azuladas, nubes más definidas, bordes de sombra suaves (Alta/Ultra), hojas de palmeras y árboles translúcidas (ya no se ven negras por debajo), llantas con dibujo y letras en el costado, y color más vivo también en celular (calidad Media/Baja).
- Sombra de contacto en la base de los edificios (se ven asentados en el suelo).
- Aviones y barcos con **luces de navegación** (roja a la izquierda, verde a la derecha) y luces **estroboscópicas** blancas que parpadean; humo blanco de las llantas cuando el carro derrapa.

- **Tablets (calidad Media):** ahora también tienen resplandor (bloom) barato a baja resolución, así que las farolas, el neón, las ventanas y los faros brillan; sombras más nítidas (mapa 2048 con bordes suaves).
- **Noche:** cielo azul marino en vez de negro, resplandor naranja de la ciudad en el horizonte, luna con halo, halos alrededor de cada farola y charcos de luz más grandes en el piso.
- Planta baja de las torres: vestíbulo de vidrio con el interior iluminado (recepción, lámparas, plantas y gente) en vez de pared lisa; semáforos con brillo más moderado.
- Personas con los brazos un poco separados del cuerpo (postura más natural).

- **Isla Gran Manzana (estilo Nueva York, inventada):** al oeste de Miami, se llega por un **puente colgante** de piedra con cables (o en avión). Tiene:
  - **Torre Aurora** (antena, 175 m) y **Edificio Cromo** (aguja Art Deco).
  - torres de vidrio al sur, edificios Art Deco de piedra en el centro y calles de ladrillo con escaleras de incendio y tanques de agua al norte;
  - un **parque central** con lago y glorieta, y una **plaza de pantallas** con anuncios inventados (brilla de noche);
  - entradas de metro con farolas verdes, carritos de perros calientes y **taxis amarillos** en el tráfico.
- **Más aeropuertos:**
  - **Aeropuerto Gran Manzana** (pista, terminal de vidrio con techo curvo, mangas, torre de control y hangares);
  - **Aeropuerto Internacional de Miami** (al norte de Miami, con carretera desde la ciudad);
  - más aviones estacionados en el de Punta Cana.
- **Aviones nuevos:**
  - **Avión de Pasajeros Aerocaribe 300** (bimotor de fuselaje redondo, lento al girar pero muy estable);
  - **Bimotor Isleño 40** (hélices que giran, ágil).
  - Se pilotan, se compran en el hangar y están en los trucos del teléfono.
- **Gráficos ronda 3:**
  - Asfalto gris real (antes casi negro) con huellas de llantas, parches de asfalto nuevo, manchas de aceite y desgaste que no se repiten; aceras con manchas de suciedad.
  - Fachadas con chorreados de lluvia y cada edificio con un tono un poco distinto.
  - Rascacielos más variados en Punta Cana: piedra Art Deco, vidrio azul y verde, escalonados, con remate de cobre, aguja, corona de luces o helipuerto.
  - Arena más dorada con ondas y huellas.
  - Las sombras ya no salen negras (sobre todo al atardecer).
  - Personas con brazos y piernas más gruesos y naturales.
- **Todo el mapa estilo Nueva York (ronda 4):**
  - La ciudad principal ahora es la **Gran Manzana Sur**:
    - rascacielos Art Deco escalonados con agujas y pirámides de cobre, y torres de vidrio con coronas de luz;
    - filas de edificios de ladrillo con escaleras de incendio y tanques de agua en las azoteas;
    - hoteles de piedra frente a la playa y un malecón de madera con faroles;
    - árboles de hoja ancha en vez de palmas, aceras amplias, más taxis amarillos y un aeropuerto con terminal de vidrio y techo de acero.
  - Miami sigue igual (con sus palmas y su estilo Art Deco de colores), unida por el puente.
  - Las misiones, tiendas, bancos, hospital y lugares importantes están donde siempre.
  - **Peatones con ropa de ciudad:** chaqueta abierta con solapas, traje con corbata, sudadera con capucha, vestido, abrigo largo, manga larga, mochilas, bolsos y gorros de lana.
- **Carros:** guardabarros abultados alrededor de las ruedas, tomas de aire laterales en los superdeportivos y toma en el capó de los muscle.

## Controles
- **A pie:** WASD, Shift correr (en el celular, botón CORRER), Espacio saltar, click izq. disparar, click der. apuntar, **mantén Tab = rueda de armas** (mueve el ratón hacia el arma y suelta; el juego va en cámara lenta), 1-9 / rueda del ratón / Q-E cambiar rápido, R recargar, F subir/bajar, G robar (en una marca verde).
- **Carro / moto:** W/S acelerar/frenar, A/D girar, Espacio freno de mano, Shift nitro, H bocina.
- **Tanque:** igual que el carro; la torreta gira hacia donde mira la cámara y el click izquierdo dispara el cañón (en el celular, botón 💥).
- **Avioneta / jet / caza:** W/S motor, ↑/↓ nariz, A/D inclinar, Q/E timón, Espacio frenos, Shift postcombustión, G tren de aterrizaje (en el aire), V cabina. Caza: click izq. ametralladora, click der. o R misil. Si sueltas todo, el avión se nivela solo. Si aterrizas sin tren, chocas.
- **Comprar / vender:** camina hasta la marca de la casa, el concesionario, el hangar o la marina y se abre el menú.
- **Bote / moto acuática:** igual que el carro. Solo te puedes bajar cerca del muelle o de la orilla.
- **Celular (pantalla táctil):** teléfono horizontal. Lado izquierdo = joystick para moverte, arrastrar en el lado derecho = mirar, botones en pantalla según el modo (a pie, carro, bote, avioneta). Toca ⇄ para la siguiente arma o mantenlo y arrastra para abrir la rueda de armas.
- **GPS:** abre el mapa (M o botón MAPA; el juego se pausa) y toca o haz clic donde quieras ir. Sale una ruta morada por las calles en el minimapa y la flecha de arriba te dice hacia dónde doblar y cuántos metros faltan. Sin destino marcado, la ruta amarilla va a tu objetivo.
- **Edificios:** F en una puerta para entrar; adentro camina a las marcas (azul = salir, amarilla = ascensor, verde = descansar).
- **Llamada:** K para unirte o colgar (necesitas estar en una sala y dar permiso al micrófono).
- **Otros:** P teléfono, M mapa, T adelantar la hora, N silenciar, Esc pausa.

## Desarrollo
```
npm install
npm run build   # genera game.js a partir de src/
```
