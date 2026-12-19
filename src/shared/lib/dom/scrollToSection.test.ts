// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { scrollToSection } from './scrollToSection';

const envMocks = vi.hoisted(() => ({
  isClient: vi.fn<() => boolean>(),
  prefersReducedMotion: vi.fn<() => boolean>(),
}));

vi.mock('./env', () => envMocks);

const scrollIntoView = vi.fn();

describe('scrollToSection', () => {
  beforeEach(() => {
    envMocks.isClient.mockReturnValue(true);
    envMocks.prefersReducedMotion.mockReturnValue(false);
    scrollIntoView.mockReset();
    document.body.innerHTML = '';
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('прокручивает к секции плавно', () => {
    const section = document.createElement('section');

    section.id = 'overview';
    section.scrollIntoView = scrollIntoView;
    document.body.append(section);

    scrollToSection('overview');

    expect(scrollIntoView).toHaveBeenCalledTimes(1);
    expect(scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'start',
    });
  });

  it('прокручивает мгновенно при prefers-reduced-motion', () => {
    envMocks.prefersReducedMotion.mockReturnValue(true);

    const section = document.createElement('section');

    section.id = 'overview';
    section.scrollIntoView = scrollIntoView;
    document.body.append(section);

    scrollToSection('overview');

    expect(scrollIntoView).toHaveBeenCalledWith({
      behavior: 'auto',
      block: 'start',
    });
  });

  it('ничего не делает на сервере', () => {
    envMocks.isClient.mockReturnValue(false);

    const section = document.createElement('section');

    section.id = 'overview';
    section.scrollIntoView = scrollIntoView;
    document.body.append(section);

    scrollToSection('overview');

    expect(scrollIntoView).not.toHaveBeenCalled();
  });

  it('ничего не делает, если секция не найдена', () => {
    expect(() => scrollToSection('missing')).not.toThrow();
  });
});
