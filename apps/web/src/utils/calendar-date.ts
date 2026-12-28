/** Format date-only business fields without shifting them into the viewer's time zone. */
const calendarFormatter = new Intl.DateTimeFormat('es-DO', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatCalendarDate(value: string): string {
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? 'Fecha no disponible' : calendarFormatter.format(parsed);
}
