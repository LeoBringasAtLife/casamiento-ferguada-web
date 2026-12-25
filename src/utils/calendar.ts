export interface CalendarEventInput {
  title: string;
  description: string;
  location: string;
  startIsoDate: string;
  durationHours?: number;
}

function formatIcsUtc(date: Date): string {
  const iso = date.toISOString();
  return iso.replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

/**
 * Genera el contenido de un archivo .ics (RFC 5545) para agendar el casamiento.
 */
export function buildIcsContent(input: CalendarEventInput): string {
  const startDate = new Date(input.startIsoDate);
  if (Number.isNaN(startDate.getTime())) {
    throw new Error(`Fecha de inicio inválida para .ics: ${input.startIsoDate}`);
  }

  const durationHours = input.durationHours ?? 8;
  const endDate = new Date(startDate.getTime() + durationHours * 60 * 60 * 1000);
  const nowUtc = formatIcsUtc(new Date());

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Fer y Guada//Save the Date//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:fer-y-guada-${formatIcsUtc(startDate)}@casamiento`,
    `DTSTAMP:${nowUtc}`,
    `DTSTART:${formatIcsUtc(startDate)}`,
    `DTEND:${formatIcsUtc(endDate)}`,
    `SUMMARY:${escapeIcsText(input.title)}`,
    `DESCRIPTION:${escapeIcsText(input.description)}`,
    `LOCATION:${escapeIcsText(input.location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return `${lines.join('\r\n')}\r\n`;
}

/**
 * Descarga un archivo .ics en el navegador.
 */
export function downloadIcsEvent(input: CalendarEventInput, filename = 'fer-y-guada.ics'): void {
  const content = buildIcsContent(input);
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
