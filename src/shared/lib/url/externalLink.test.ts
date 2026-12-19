import { describe, expect, it } from 'vitest';
import { isExternalHref, isHttpHref } from './externalLink';

describe('isExternalHref', () => {
  it('распознаёт абсолютные и протокол-относительные ссылки', () => {
    expect(isExternalHref('https://rosatom.ru')).toBe(true);
    expect(isExternalHref('http://example.com/projects')).toBe(true);
    expect(isExternalHref('//cdn.example.com/image.jpg')).toBe(true);
  });

  it('распознаёт mailto и tel', () => {
    expect(isExternalHref('mailto:press@rosatom.ru')).toBe(true);
    expect(isExternalHref('tel:+74951234567')).toBe(true);
  });

  it('считает внутренними якоря и относительные пути', () => {
    expect(isExternalHref('/projects')).toBe(false);
    expect(isExternalHref('#map')).toBe(false);
    expect(isExternalHref('documents/report.pdf')).toBe(false);
  });
});

describe('isHttpHref', () => {
  it('пропускает только http и https', () => {
    expect(isHttpHref('http://example.com')).toBe(true);
    expect(isHttpHref('https://example.com')).toBe(true);
    expect(isHttpHref('mailto:press@rosatom.ru')).toBe(false);
    expect(isHttpHref('//example.com')).toBe(false);
    expect(isHttpHref('#map')).toBe(false);
  });
});
