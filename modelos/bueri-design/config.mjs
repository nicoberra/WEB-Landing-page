// ============================================================================
//  MODELO: Bueri Design (cerámica de autor de Jackie Bueri, Buenos Aires)
//  Propuesta para ofrecerle la web. Todo sale de su nota en Caras Deco
//  (diciembre 2025): textos, dirección, horarios, WhatsApp y las 5 fotos.
//  La página está entera en bueri.html.
//  A CONFIRMAR CON ELLA: horarios en el local nuevo (Virrey Loreto 3435),
//  nombres de las piezas y más fotos.
// ============================================================================
export default {
  // Es una propuesta: no tiene que aparecer en Google
  demo: true,
  site: {
    lang: 'es',
    locale: 'es_AR',
    url: '',
    title: 'Bueri Design · Cerámica de autor en Buenos Aires',
    description: 'Piezas únicas de cerámica hechas a mano por Jackie Bueri, diseñadora de interiores. Taller en Virrey Loreto 3435, Buenos Aires.',
    ogImage: '',
    themeColor: '#edf2ef',
    structuredData: false,
  },
  person: { name: 'Jackie Bueri', profession: 'Cerámica de autor' },
  logo: { type: 'monogram', text: 'B' },
  contact: {},
  social: [],
  // Solo para la revisión automática (la página usa sus propios colores)
  colors: {
    light: {
      bg: '#edf2ef', surface: '#f8faf8', placeholder: '#c9d6d1', ink: '#101b3d', muted: '#46526f',
      line: '#c9d6d1', accent: '#1d46a8', accentInk: '#ffffff', accentSoft: '#a9d6cf', highlight: '#e3b196',
    },
  },
  fonts: { googleFontsUrl: '', display: 'serif', body: 'sans-serif', accent: 'cursive', mono: 'monospace' },
};
