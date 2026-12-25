import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { buildIcsContent } from './calendar.ts';
import { getTimeRemaining, padUnit } from './countdown.ts';

describe('countdown', () => {
  it('calcula correctamente días, horas, minutos y segundos restantes', () => {
    const target = '2027-10-16T18:00:00-03:00';
    const targetMs = Date.parse(target);
    const offsetMs =
      5 * 24 * 60 * 60 * 1000 +
      4 * 60 * 60 * 1000 +
      3 * 60 * 1000 +
      2 * 1000;

    const result = getTimeRemaining(target, targetMs - offsetMs);

    assert.deepEqual(result, {
      days: 5,
      hours: 4,
      minutes: 3,
      seconds: 2,
      isFinished: false,
    });
  });

  it('devuelve ceros y isFinished=true cuando la fecha ya pasó', () => {
    const target = '2026-01-01T00:00:00-03:00';
    const afterMs = Date.parse('2026-01-02T00:00:00-03:00');

    const result = getTimeRemaining(target, afterMs);

    assert.deepEqual(result, {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isFinished: true,
    });
  });

  it('formatea unidades menores a 10 con cero adelante', () => {
    assert.equal(padUnit(0), '00');
    assert.equal(padUnit(7), '07');
    assert.equal(padUnit(12), '12');
    assert.equal(padUnit(125), '125');
  });
});

describe('calendar (.ics)', () => {
  it('genera un archivo VCALENDAR válido con DTSTART y DTEND en UTC', () => {
    const ics = buildIcsContent({
      title: 'Casamiento Fer y Guada',
      description: '¡Nos casamos!',
      location: 'Lugar a confirmar',
      startIsoDate: '2027-10-16T18:00:00-03:00',
      durationHours: 6,
    });

    assert.match(ics, /^BEGIN:VCALENDAR\r\n/);
    assert.match(ics, /BEGIN:VEVENT\r\n/);
    assert.match(ics, /DTSTART:20271016T210000Z\r\n/);
    assert.match(ics, /DTEND:20271017T030000Z\r\n/);
    assert.match(ics, /SUMMARY:Casamiento Fer y Guada\r\n/);
    assert.match(ics, /END:VCALENDAR\r\n$/);
  });
});
