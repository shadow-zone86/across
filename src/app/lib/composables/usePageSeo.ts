import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE_SEPARATOR,
} from '@/shared/config/constants';

export function usePageSeo(title: string, description: string = SITE_DESCRIPTION): void {
  const pageTitle = `${title}${SITE_TITLE_SEPARATOR}${SITE_NAME}`;

  useSeoMeta({
    title: pageTitle,
    description,
    ogTitle: pageTitle,
    ogDescription: description,
    twitterCard: 'summary_large_image',
    twitterTitle: pageTitle,
    twitterDescription: description,
  });
}
