# Publicar el regalo de Navidad (para la sesión de Claude en la compu de Nico)

Todo el regalo ya está terminado y guardado. **No hay que rediseñar, investigar ni cambiar
nada**: solo copiarlo tal cual y publicarlo en Vercel.

## Dónde está

- Repositorio: `nicoberra/web-landing-page` (GitHub)
- Rama: `claude/brave-lamport-ecu7rk`
- Carpeta: `modelos/regalo-navidad/`
  - `regalo.html`: la página entera (textos, 17 fotos con su texto atrás, música, mapa, cuenta regresiva).
  - `assets/`: fotos (`assets/fotos/`) y el mapa (`assets/mapa/`).
  - `config.mjs`: la dirección web (`site.url`) y `demo: true` (así no aparece en Google; dejalo así).
  - `page.mjs`: le dice al generador que use `regalo.html` tal cual.

Si no hay acceso a GitHub, Nico tiene el mismo contenido en `regalo-navidad.zip`.
Descomprimilo dentro de `modelos/`, de modo que quede `modelos/regalo-navidad/regalo.html`.

## Pasos

1. Traer la rama y pararse en ella:
   ```bash
   git fetch origin claude/brave-lamport-ecu7rk
   git checkout claude/brave-lamport-ecu7rk
   git pull
   ```
   Si el repo local no es este, cloná `nicoberra/web-landing-page` y hacé lo mismo.
   Es Node sin dependencias, así que no hace falta `npm install`.

2. Armar y revisar:
   ```bash
   npm run build -- --modelo regalo-navidad
   npm run check -- --modelo regalo-navidad
   ```
   El check da **2 errores conocidos que se dejan a propósito**: "un solo <h1> (tiene 3)" y
   "salto h1→h3". No los arregles. Todo lo que hace falta queda en la carpeta `dist/`.

3. Publicar `dist/` en Vercel, en el **mismo proyecto que hoy responde en
   `https://regalo-navidad-nsaoq.vercel.app`**, para que el link que Nico le da a Sofi siga
   siendo el mismo:
   ```bash
   vercel deploy dist --prod
   ```
   Cuando pregunte, vinculalo a ese proyecto existente. No subas la carpeta `.vercel` a git.
   - Otra opción: conectar ese proyecto de Vercel a este repo, en la rama de arriba, con la
     variable de entorno `MODELO=regalo-navidad`, comando de build `npm run build` y salida
     `dist`. Así publica solo en cada push.
   - Si se usa otro proyecto u otro dominio, cambiá `site.url` en `config.mjs` por la
     dirección nueva y repetí los pasos 2 y 3. Esa dirección la usa el botón "agendar"
     (`regalo.ics`).

4. Comprobar en la dirección publicada, en el celular:
   - Antes del 24/12 a las 24:00 (hora de Argentina) se ve la pantalla "todavía no podés
     abrirlo", con la cuenta regresiva. **Es lo correcto**: se abre sola el
     `2026-12-25T00:00 -03:00`.
   - Existen `/assets/fotos/mes-01-febrero.webp` y `/regalo.ics`.
   - No cambies la fecha de apertura. La vista previa usa otra fecha solo para poder
     probarla.

## Qué tiene (para no tocarlo sin querer)

- Cuenta regresiva hasta Navidad, apertura del paquete, contadores de 10 meses juntos
  (desde el 15/02/2026) y "tocá para seguir".
- Cámara con flash: 17 fotos, una por mes (junio 2, julio 6), con texto escrito a mano atrás
  y la fecha.
- Música de fondo: "Ojitos Lindos" (YouTube, en `DATA.cancion`). Empieza al tocar el
  paquete y tiene un botón 🎵 para pausar.
- Mapa, carta, árbol final ("Feliz Navidad, mi amor").

## Si después Nico cambia algo en la otra sesión

Se hace en esta misma rama. Repetí `git pull` y los pasos 2 y 3.
