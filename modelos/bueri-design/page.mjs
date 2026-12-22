// Bueri Design: la página es bueri.html tal cual (trae sus estilos y su código adentro).
import { readFileSync } from 'node:fs';

export function renderPage() {
  return readFileSync(new URL('./bueri.html', import.meta.url), 'utf8');
}
