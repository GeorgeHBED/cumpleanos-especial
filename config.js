/**
 * Configuración editable de la dedicatoria de cumpleaños.
 * Para personalizar la página, modifica únicamente este archivo.
 * No necesitas tocar el código HTML ni CSS.
 */
window.CUMPLEANOS_CONFIG = {
  // Datos principales
  recipientShort: 'Luz Yesenia',
  recipientFull: 'Luz Yesenia Huaman',
  monogram: 'LY',
  senderFull: 'Anderson Huaman Machaca',

  // Textos de la portada
  heroPreline: 'Hoy celebramos a alguien muy especial',
  heroGreeting: 'Feliz cumpleaños,',
  heroName: 'Luz Yesenia',
  heroPhrase:
    'Hoy es un día especial porque celebra su cumpleaños una persona que merece toda la felicidad del mundo.',
  heroButton: 'Abrir mi sorpresa',

  // Frase editorial de transición
  interludeQuote:
    'Hay personas que hacen más bonito el mundo con tan solo existir.',

  // Carta romántica en primera persona (Anderson -> Luz)
  letter: {
    salutation: 'Querida Luz Yesenia,',
    dateLabel: 'En tu cumpleaños',
    paragraphs: [
      'Quise dedicarte este pequeño espacio para desearte un muy feliz cumpleaños. Hay personas cuya sola presencia transmite calma, luz y algo genuinamente especial, y tú eres una de ellas.',
      'Admiro la manera sencilla y auténtica en la que iluminas lo cotidiano. Por eso, hoy me alegra celebrar tu vida y desearte que cada día te encuentre rodeada de tranquilidad, afecto y motivos sinceros para sonreír.',
      'En este nuevo año te deseo caminos llenos de serenidad, metas que te ilusionen y alegrías que superen todo lo que imaginas. Que nunca te falte salud, paz ni la certeza de lo valiosa que eres.',
      'Ojalá la vida te devuelva con generosidad todo lo bonito que despiertas a tu alrededor. Mereces siempre lo mejor, hoy y en cada capítulo que esté por comenzar.',
    ],
    closing: 'Con mucho cariño,',
  },

  // Galería editorial tipo álbum.
  // Cuando tengas fotografías reales, guárdalas en la carpeta "images/"
  // y coloca la ruta en `src`, por ejemplo: 'images/foto-1.jpg'
  gallery: [
    {
      id: 'lamina-1',
      roman: 'Lámina I',
      title: 'Una luz propia',
      caption: 'Espacio reservado para tu fotografía favorita.',
      aspect: 'portrait',
      tone: 'blush',
      src: '',
      alt: 'Espacio editorial reservado para la primera fotografía de Luz Yesenia',
    },
    {
      id: 'lamina-2',
      roman: 'Lámina II',
      title: 'Instante de calma',
      caption: 'Un momento especial listo para guardar aquí.',
      aspect: 'landscape',
      tone: 'champagne',
      src: '',
      alt: 'Espacio editorial reservado para la segunda fotografía de Luz Yesenia',
    },
    {
      id: 'lamina-3',
      roman: 'Lámina III',
      title: 'Sonrisa sincera',
      caption: 'Un recuerdo para volver a sonreír cuando lo veas.',
      aspect: 'portrait',
      tone: 'rose-soft',
      src: '',
      alt: 'Espacio editorial reservado para la tercera fotografía de Luz Yesenia',
    },
    {
      id: 'lamina-4',
      roman: 'Lámina IV',
      title: 'Nuevo capítulo',
      caption: 'Una página en blanco para las alegrías que vienen.',
      aspect: 'square',
      tone: 'ivory',
      src: '',
      alt: 'Espacio editorial reservado para la cuarta fotografía de Luz Yesenia',
    },
  ],

  // Momentos especiales (mensajes breves y delicados)
  moments: [
    {
      title: 'Una sonrisa que ilumina',
      body: 'Hay gestos sencillos que tienen el don de volver más amable cualquier día. Tu manera de sonreír y transmitir calidez merece celebrarse hoy y siempre.',
      note: 'Primera intención',
    },
    {
      title: 'Una persona extraordinaria',
      body: 'Entre la prisa del mundo, coincidir con alguien que irradia nobleza, respeto y sensibilidad es un verdadero regalo. Eres alguien digna de admirar.',
      note: 'Segunda intención',
    },
    {
      title: 'Un nuevo año lleno de posibilidades',
      body: 'Que este nuevo comienzo te regale sueños que florezcan, decisiones que te acerquen a tu paz y pequeños momentos que se vuelvan inolvidables.',
      note: 'Tercera intención',
    },
  ],

  // Deseo final
  finalWish: {
    quote:
      'Que la vida te regale tantos motivos para sonreír como los que tú puedes regalar a los demás.',
    closing: 'Con mucho cariño,',
  },

  // Música ambiental opcional:
  // Si deseas usar tu propia canción en MP3, guarda el archivo en la carpeta
  // "audio/" y escribe la ruta aquí (ej: 'audio/melodia.mp3').
  // Si lo dejas vacío (''), sonará una delicada melodía de piano ambiental
  // generada de forma nativa en el navegador, iniciada solo al pulsar el botón.
  musicUrl: '',
  musicLabelPlay: 'Escuchar melodía',
  musicLabelPause: 'Pausar melodía',
};
