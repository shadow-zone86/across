const NBSP = '\u00A0';

/** Целое число в русской раскладке: 37965 → «37 965» (неразрывные пробелы). */
export function formatNumber(value: number): string {
  const rounded = Math.round(value);
  const sign = rounded < 0 ? '−' : '';
  const digits = String(Math.abs(rounded));

  return `${sign}${digits.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP)}`;
}

/** Дробное число с запятой: 38.0 → «38,0». */
export function formatDecimal(value: number, digits: number = 1): string {
  return value.toFixed(digits).replace('.', ',');
}

/** Мощность в мегаваттах: 4800 → «4 800 МВт». */
export function formatPowerMw(mw: number): string {
  return `${formatNumber(mw)}${NBSP}МВт`;
}

/** Мощность в гигаваттах: 37965 → «38,0 ГВт». */
export function formatPowerGw(mw: number): string {
  return `${formatDecimal(mw / 1000, 1)}${NBSP}ГВт`;
}
