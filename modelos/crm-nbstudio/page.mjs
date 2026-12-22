// CRM de NB.studio: la página es crm.html tal cual (trae sus estilos y su código adentro).
import { readFileSync } from 'node:fs';

export function renderPage() {
  return readFileSync(new URL('./crm.html', import.meta.url), 'utf8');
}
