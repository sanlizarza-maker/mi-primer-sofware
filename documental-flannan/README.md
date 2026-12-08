# Flannan, 1900: mini documental vertical

Mini documental de 68 segundos (9:16, 1080×1920, 30 fps, H.264 + AAC) sobre la desaparición de los tres fareros de las islas Flannan en diciembre de 1900.

- `flannan_documental_9x16.mp4`: el video final (subtítulos en español incrustados, sin voz, sin marca de agua).
- `subtitulos_es.srt`: los mismos textos en un archivo aparte, por si quieres subtítulos que se puedan desactivar.

## Qué es y qué no es

Todo el video se genera por código: cada fotograma se calcula en Python (NumPy/OpenCV). No se usaron IA generativa, vídeo de archivo ni motor 3D.

- **Océano**: olas analíticas en perspectiva, con reflejo de Fresnel, brillo especular, espuma y niebla de distancia.
- **Mapa**: contornos reales de Natural Earth (dominio público) en proyección ortográfica, con un relieve sombreado que es decorativo. Las islas Flannan no aparecen en esos datos y están dibujadas a mano en su posición real (58,29° N, 7,59° O).
- **Personajes**: siluetas estilizadas con luz de contorno. **No son personas 3D hiperrealistas**: con estas herramientas no es posible. Cada uno tiene una silueta fija (gorra, barba, complexión) para que se le reconozca entre escenas.
- **Audio**: banda sonora sintetizada (drone, viento, mar, truenos sincronizados con los relámpagos, sirena del barco). Sin voz.

## Rigor histórico

Datos que sí aparecen (fuentes habituales: el informe del superintendente Robert Muirhead de 1901 y el relato de Joseph Moore):
- Fareros: James Ducat (principal), Thomas Marshall (ayudante) y Donald MacArthur (suplente).
- Las islas están a unos 32 km al oeste de Lewis. El faro de Eilean Mòr se encendió en diciembre de 1899.
- 15 de diciembre de 1900: el vapor *Archtor* informa de que la luz está apagada.
- 26 de diciembre: llega el *Hesperus* (capitán James Harvie). Nadie lo recibe, y la sirena y una bengala no obtienen respuesta. Joseph Moore encuentra el faro vacío y el reloj parado.
- Daños en el embarcadero oeste: barandillas dobladas y una roca de más de una tonelada desplazada. Faltaban dos impermeables.
- La hipótesis más aceptada es una ola enorme, pero **no está confirmada**, y el video lo dice así.

Lo que se ha evitado a propósito: diálogos, fantasmas, la «cena intacta» y la «silla volcada» (son leyendas posteriores), las falsas anotaciones dramáticas del cuaderno de registro y cualquier escena de la desaparición en sí. Las escenas con personas llevan el rótulo «RECREACIÓN ILUSTRATIVA». El mapa de la isla está marcado como «esquema aproximado».

## Regenerar

```bash
pip install numpy opencv-python-headless pillow scipy
./fetch_data.sh                 # datos geográficos y tipografías (OFL)
python render.py                # unos 12 min en 4 núcleos
python render.py --preview 1.5 33 52   # fotogramas sueltos en preview/
```

Archivos: `engine.py` (océano, cielo, niebla, lluvia, haz del faro, etalonaje), `assets.py` (faro, isla, interiores, personajes, barco), `mapgeo.py` (globo y mapa), `shots.py` (las 20 tomas, línea de tiempo y textos), `audio.py`, `render.py`.
