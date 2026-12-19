import { describe, expect, it } from 'vitest';
import { absoluteUrl } from './absoluteUrl';
import { isExternalHref, isHttpHref } from './externalLink';

describe('absoluteUrl', () => {
  it('склеивает базовый адрес и путь без двойного слэша', () => {
    expect(absoluteUrl('https://atomstroy.example/', '/')).toBe('https://atomstroy.example/');
    expect(absoluteUrl('https://atomstroy.example', 'images/og.jpg')).toBe('https://atomstroy.example/images/og.jpg');
  });
});

describe('externalLink', () => {
  it('распознаёт внешние и http-ссылки', () => {
    expect(isExternalHref('https://rosatom.ru')).toBe(true);
    expect(isExternalHref('/projects')).toBe(false);
    expect(isHttpHref('http://example.com')).toBe(true);
    expect(isHttpHref('#map')).toBe(false);
  });
});
