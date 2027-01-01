/**
 * Día del calendario de quien usa la aplicación, como AAAA-MM-DD.
 *
 * `toISOString()` no sirve para esto: da el día de Londres. En Bolivia, desde
 * las 20:00 ya es "mañana", y los cortes de la noche se perdían del total del día.
 */
export function diaLocal(momento = new Date()) {
  const d = new Date(momento);
  const dos = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
}

/** El día que cae `dias` después de `desde`. */
export function sumarDias(dias, desde = new Date()) {
  const d = new Date(desde);
  d.setDate(d.getDate() + dias);
  return diaLocal(d);
}

/** ¿Ese momento guardado (ISO) fue en ese día (AAAA-MM-DD)? */
export function esDelDia(iso, dia) {
  return Boolean(iso) && diaLocal(iso) === dia;
}

/** ¿Ese momento guardado (ISO) fue en ese mes (AAAA-MM)? */
export function esDelMes(iso, mes) {
  return Boolean(iso) && diaLocal(iso).startsWith(mes);
}
