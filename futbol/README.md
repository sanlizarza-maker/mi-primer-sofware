# Fútbol 3D – Ligas

Juego de fútbol en 3D que funciona en el navegador (ordenador, móvil o tablet). Hecho con [Three.js](https://threejs.org).

## Cómo jugar

1. Abre `futbol/index.html` en el navegador (doble clic vale; no hace falta instalar nada).
2. Elige **Partido rápido** (tu equipo + rival) o **Modo Liga**.

### Controles (teclado)

| Tecla | Acción |
|---|---|
| WASD / Flechas | Mover |
| Shift | Sprint |
| Espacio | Pase raso · sin balón: cambiar jugador |
| E | Pase largo / centro |
| X o K (mantener y soltar) | Tiro (más tiempo = más potencia) · sin balón: entrada |
| C | Regate (con balón) |
| Q | Cambiar jugador |
| Esc / P | Pausa |

En móvil aparecen un joystick y botones en pantalla (mejor en horizontal).

## Contenido

- 4 ligas: LaLiga, Premier League, Bundesliga y Serie A, con 6 equipos cada una (24 en total).
- Modo Liga: ida y vuelta (10 jornadas), clasificación, resultados de la jornada, tabla de goleadores
  y temporadas nuevas. El progreso se guarda en el navegador.
- Estadio nocturno con focos, gradas con público, vallas LED, red en las porterías, sombras en tiempo real.
- Sonido sintetizado (público, silbato, golpeo, lluvia).
- Regates, tiros con efecto, cámara lenta cuando el tiro va a entrar, faltas, tiros libres y penaltis.
- Comentarista en pantalla, confeti y videomarcadores en los goles, repeticiones.
- Ambientes: noche, día y lluvia. Modo 3D para gafas rojo/cian.

## Editar equipos y jugadores

Todo está en `data.js`: nombres, dorsales, colores de la camiseta y valoración (rating) de cada equipo.
Las plantillas son aproximadas a la temporada 2025/26 y pueden estar desactualizadas.

## Aviso

Proyecto personal y sin ánimo de lucro. Los nombres de clubes y jugadores son de sus respectivos dueños;
el juego no usa escudos, logos ni imágenes oficiales. Si quisieras publicarlo o venderlo necesitarías licencias.
