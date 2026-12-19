import { describe, expect, it } from 'vitest';
import { formatDecimal, formatNumber, formatPowerGw, formatPowerMw } from './formatNumber';

describe('formatNumber', () => {
  it('разделяет тысячи неразрывным пробелом', () => {
    expect(formatNumber(37965)).toBe('37\u00A0965');
    expect(formatNumber(4800)).toBe('4\u00A0800');
  });

  it('не добавляет разделитель в короткие числа', () => {
    expect(formatNumber(70)).toBe('70');
    expect(formatNumber(0)).toBe('0');
  });

  it('ставит знак минус перед отрицательными числами', () => {
    expect(formatNumber(-1234)).toBe('−1\u00A0234');
    expect(formatNumber(-70)).toBe('−70');
  });

  it('форматирует дробные значения с запятой', () => {
    expect(formatDecimal(37.965)).toBe('38,0');
    expect(formatDecimal(12.345, 2)).toBe('12,35');
  });

  it('собирает мощность в МВт и ГВт', () => {
    expect(formatPowerMw(4800)).toBe('4\u00A0800\u00A0МВт');
    expect(formatPowerGw(37965)).toBe('38,0\u00A0ГВт');
  });
});
