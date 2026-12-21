// ============================================================================
//  MODELO: Regalo de Navidad para Sofi (de Nico)
//  Copia fiel de regalo-navidad-nsaoq.vercel.app. Es una sola página que ya
//  trae todo adentro: los textos y fotos se cambian en regalo.html, en el
//  bloque "Todo lo que se cambia está acá" (const DATA = { ... }).
//  Las fotos del mapa están en assets/fotos y las imágenes del mapa en assets/mapa.
// ============================================================================
export default {
  // El regalo no tiene que aparecer en Google
  demo: true,
  site: {
    lang: 'es',
    locale: 'es_AR',
    // PENDIENTE: la dirección final cuando se publique (se usa en el aviso
    // del calendario, regalo.ics)
    url: 'https://regalo-navidad-nsaoq.vercel.app',
    title: 'Un regalo para vos',
    description: 'Se abre el 24 a la noche, a las 12 en punto. Un regalo de Navidad para Sofi, con fotos, un mapa y una carta.',
    ogImage: '',
    themeColor: '#0c2219',
    structuredData: false,
  },
  person: { name: 'Nico', profession: 'Regalo de Navidad' },
  logo: { type: 'monogram', text: '🎁' },
  contact: {},
  social: [],
  // Solo para la revisión automática (la página usa sus propios colores)
  colors: {
    light: {
      bg: '#0c2219',
      surface: '#12301f',
      placeholder: '#0f2a1c',
      ink: '#fbf4e6',
      muted: '#d8ccb4',
      line: '#2a4a38',
      accent: '#e2b860',
      accentInk: '#0c2219',
      accentSoft: '#1c3a2a',
      highlight: '#c8323a',
    },
  },
  fonts: { googleFontsUrl: '', display: 'serif', body: 'sans-serif', accent: 'cursive', mono: 'monospace' },
};
