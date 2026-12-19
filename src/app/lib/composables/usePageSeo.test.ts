import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE_SEPARATOR,
} from '@/shared/config/constants';
import { usePageSeo } from './usePageSeo';

const useSeoMetaMock = vi.hoisted(() => vi.fn());

vi.mock('#app/composables/head', () => ({
  useSeoMeta: useSeoMetaMock,
}));

describe('usePageSeo', () => {
  beforeEach(() => {
    useSeoMetaMock.mockReset();
  });

  it('формирует title с названием сайта и описанием по умолчанию', () => {
    const pageTitle = `Карта строек${SITE_TITLE_SEPARATOR}${SITE_NAME}`;

    usePageSeo('Карта строек');

    expect(useSeoMetaMock).toHaveBeenCalledTimes(1);
    expect(useSeoMetaMock).toHaveBeenCalledWith({
      title: pageTitle,
      description: SITE_DESCRIPTION,
      ogTitle: pageTitle,
      ogDescription: SITE_DESCRIPTION,
      twitterCard: 'summary_large_image',
      twitterTitle: pageTitle,
      twitterDescription: SITE_DESCRIPTION,
    });
  });

  it('передаёт собственное описание в meta, Open Graph и Twitter', () => {
    const description = 'Собственное описание страницы для поиска и соцсетей';

    usePageSeo('Проекты', description);

    expect(useSeoMetaMock).toHaveBeenCalledTimes(1);
    expect(useSeoMetaMock).toHaveBeenCalledWith(expect.objectContaining({
      title: `Проекты${SITE_TITLE_SEPARATOR}${SITE_NAME}`,
      description,
      ogDescription: description,
      twitterDescription: description,
      twitterCard: 'summary_large_image',
    }));
  });

  it('подставляет название сайта при пустом заголовке', () => {
    usePageSeo('');

    expect(useSeoMetaMock).toHaveBeenCalledWith(expect.objectContaining({
      title: `${SITE_TITLE_SEPARATOR}${SITE_NAME}`,
      ogTitle: `${SITE_TITLE_SEPARATOR}${SITE_NAME}`,
      twitterTitle: `${SITE_TITLE_SEPARATOR}${SITE_NAME}`,
    }));
  });
});
