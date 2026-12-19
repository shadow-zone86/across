import { describe, expect, it } from 'vitest';
import { absoluteUrl } from './absoluteUrl';

describe('absoluteUrl', () => {
  it('склеивает базовый адрес и путь без двойного слэша', () => {
    expect(absoluteUrl('https://atomstroy.example/', '/')).toBe('https://atomstroy.example/');
    expect(absoluteUrl('https://atomstroy.example', 'images/og.jpg')).toBe('https://atomstroy.example/images/og.jpg');
  });
});
