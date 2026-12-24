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
      'Hoy quiero desearte un cumpleaños muy feliz y decirte lo agradecido que estoy por tenerte en mi vida, espero que pases un día muy bonito y que nunca te falten motivos para sonreír.',
      'Me siento feliz de compartir mis días contigo y de tener a mi lado a una persona tan especial, gracias por tu cariño, tu compañía y por todos esos momentos que poco a poco se convierten en recuerdos bonitos.',
      'Deseo que este nuevo año de vida te traiga mucha salud alegría y que puedas cumplir todo lo que te propongas porque mereces que te pasen cosas bonitas y que la vida siempre te sorprenda para bien.',
      'También quiero desearte una hermosa Navidad, que esta fecha esté llena de amor, tranquilidad y felicidad, y que podamos seguir compartiendo juntos muchos momentos como este.',
      'Espero que sigamos caminando juntos, apoyándonos en los buenos y malos momentos y disfrutando de todo lo que todavía nos queda por vivir porque uno de los regalos más bonitos es poder compartir la vida contigo.',
      'Feliz cumpleaños y feliz Navidad te quiero mucho y deseo de corazón que siempre seas feliz.'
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
