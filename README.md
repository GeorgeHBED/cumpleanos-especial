# Regalo Digital de Cumpleaños — Luz Yesenia Huaman

Experiencia web romántica y editorial dedicada por **Anderson Huaman Machaca** para **Luz Yesenia Huaman**.

## Estructura del proyecto

- `index.html`: estructura semántica y accesible de toda la experiencia.
- `config.js`: **archivo principal de personalización** (nombre, portada, carta, galería, momentos, deseo final y música).
- `css/tokens.css`: paleta de color, tipografías, sombras y curvas de movimiento.
- `css/styles.css`: estilos editoriales responsivos, sobre con sello de lacre, galería y modal lightbox.
- `js/audio.js`: melodía ambiental opcional iniciada solo por el usuario (Web Audio API o archivo MP3 propio).
- `js/particles.js`: motas sutiles de luz dorada y rosa empolvado en `<canvas>`.
- `js/app.js`: interacciones de apertura de sorpresa, revelación de carta, lightbox, progreso de lectura y navegación.
- `images/`: carpeta destinada a las fotografías reales cuando desees agregarlas.

## Cómo personalizar

1. **Nombre, mensaje y textos**: abre `config.js` y edita los campos (`heroName`, `heroPhrase`, `letter.paragraphs`, `moments`, `finalWish.quote`, `senderFull`).
2. **Fotografías**: guarda tus imágenes en la carpeta `images/` (por ejemplo `foto-1.jpg`) y asigna la ruta en `gallery[i].src` dentro de `config.js`. También puedes probar cómo se verá cualquier foto desde el propio navegador abriendo una lámina y pulsando **Probar foto local** (la imagen solo se muestra en esa sesión y no se sube a ningún servidor).
3. **Música personalizada**: crea una carpeta `audio/`, coloca tu archivo `.mp3` (por ejemplo `audio/melodia.mp3`) y escribe esa ruta en `musicUrl` dentro de `config.js`. Si dejas `musicUrl: ''`, sonará una delicada melodía de piano ambiental generada de forma nativa en el navegador.

## Cómo abrirlo localmente

Puedes abrir `index.html` directamente en cualquier navegador moderno o servir la carpeta localmente con Node/Python:

```powershell
cd cumpleanos-especial
npx --yes serve -l 4173 .
```

Luego visita `http://localhost:4173`.
