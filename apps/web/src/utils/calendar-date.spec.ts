import { describe, expect, it } from 'vitest';
import { formatCalendarDate } from './calendar-date';

describe('formatCalendarDate', () => {
  it('keeps the calendar date of UTC midnight independently of browser time zone', () => {
    expect(formatCalendarDate('2026-12-27T00:00:00.000Z')).toBe('27/12/2026');
    expect(formatCalendarDate('2026-12-27')).toBe('27/12/2026');
  });

  it('does not render Invalid Date for invalid data', () => {
    expect(formatCalendarDate('invalid')).toBe('Fecha no disponible');
  });
});
