// ============================================================================
//  MODELO: CRM de NB.studio (el producto "CRM" para ofrecer a los negocios)
//  Junta lo mejor de los CRM de SanOu, Suple Market y Virtual Shop Baires:
//  bandeja "Para hacer hoy", pedidos con cinco estados, stock que se mueve
//  solo, ganancia real con el costo del día de la venta y caja por medio de pago.
//  Etapa 1: datos de prueba guardados en el navegador. La etapa siguiente es
//  conectarlo a Google Sheets (se cambia solo el bloque "Datos" de crm.html).
// ============================================================================
export default {
  demo: true,
  site: {
    lang: 'es', locale: 'es_AR', url: '',
    title: 'CRM · NB.studio',
    description: 'Panel para llevar pedidos, clientes, productos y caja de un negocio. Hecho por NB.studio.',
    ogImage: '', themeColor: '#f4f6fb', structuredData: false,
  },
  person: { name: 'NB.studio', profession: 'CRM para negocios' },
  logo: { type: 'monogram', text: 'NB' },
  contact: {},
  social: [],
  // Solo para la revisión automática (la página usa sus propios colores)
  colors: {
    light: {
      bg: '#f4f6fb', surface: '#ffffff', placeholder: '#dfe3ef', ink: '#0f1440', muted: '#535a7c',
      line: '#dfe3ef', accent: '#2b44ff', accentInk: '#ffffff', accentSoft: '#e8ecff', highlight: '#ffd23f',
    },
  },
  fonts: { googleFontsUrl: '', display: 'sans-serif', body: 'sans-serif', accent: 'cursive', mono: 'monospace' },
};
