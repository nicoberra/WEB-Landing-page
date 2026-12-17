// Regalo de Navidad: la página es regalo.html tal cual (trae sus estilos y su
// código adentro). Acá solo se la entrega y se arma el aviso del calendario.
import { readFileSync } from 'node:fs';

const html = () => readFileSync(new URL('./regalo.html', import.meta.url), 'utf8');

export function renderPage() {
  return html();
}

export function extraFiles(config) {
  const url = config.site.url.replace(/\/$/, '');
  const host = url.replace(/^https?:\/\//, '');
  // Aviso para el calendario del celu: suena justo cuando se puede abrir
  // (25/12 00:00 de Argentina = 03:00 UTC)
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Regalo//Navidad//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:regalo-navidad-2026@${host}`,
    'DTSTAMP:20261216T120000Z',
    'DTSTART:20261225T030000Z',
    'DTEND:20261225T033000Z',
    'SUMMARY:Ya podés abrir tu regalo 🎁',
    `DESCRIPTION:Entrá acá: ${url}`,
    `URL:${url}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'DESCRIPTION:Ya podés abrir tu regalo',
    'TRIGGER:PT0S',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
  return { 'regalo.ics': ics };
}
