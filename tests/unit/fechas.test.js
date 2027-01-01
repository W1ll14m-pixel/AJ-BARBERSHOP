import { describe, it, expect, beforeAll, afterAll, beforeEach, afterEach, vi } from 'vitest';
import { diaLocal, sumarDias, esDelDia, esDelMes } from '../../src/utils/fechas';
import { getTodayDate, getWeekEndDate } from '../../src/utils/citasUtils';

// Martes 31 de marzo de 2026, 21:30 en Bolivia. En Londres ya es 1 de abril.
const NOCHE = '2026-04-01T01:30:00.000Z';
const zonaAnterior = process.env.TZ;

describe('fechas después de las 20:00 en Bolivia', () => {
  beforeAll(() => { process.env.TZ = 'America/La_Paz'; });
  afterAll(() => { process.env.TZ = zonaAnterior; });
  beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(new Date(NOCHE)); });
  afterEach(() => { vi.useRealTimers(); });

  it('hoy sigue siendo hoy', () => {
    expect(diaLocal()).toBe('2026-03-31');
    expect(getTodayDate()).toBe('2026-03-31');
  });

  it('un corte terminado a las 21:30 cuenta en los ingresos de ese día y de ese mes', () => {
    expect(esDelDia(NOCHE, '2026-03-31')).toBe(true);
    expect(esDelDia(NOCHE, '2026-04-01')).toBe(false);
    expect(esDelMes(NOCHE, '2026-03')).toBe(true);
    expect(esDelMes(NOCHE, '2026-04')).toBe(false);
  });

  it('la próxima cita en 2 semanas cae el mismo día de la semana', () => {
    expect(sumarDias(14)).toBe('2026-04-14'); // martes, como hoy
    expect(getWeekEndDate()).toBe('2026-04-07');
  });

  it('un servicio sin terminar no cuenta', () => {
    expect(esDelDia(null, '2026-03-31')).toBe(false);
    expect(esDelMes(undefined, '2026-03')).toBe(false);
  });
});
