import { defineEventHandler, setHeader } from 'h3';
import {
  APP_PATHS,
  DATA_UPDATED_ISO,
} from '../../src/shared/config/constants';

interface SitemapEntry {
  path: string
  lastmod?: string
  changefreq?: 'daily' | 'weekly' | 'monthly' | 'yearly'
  priority?: string
}

const STATIC_PAGES: SitemapEntry[] = [
  {
    path: APP_PATHS.home,
    lastmod: DATA_UPDATED_ISO,
    changefreq: 'weekly',
    priority: '1.0',
  },
];

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderUrl(siteUrl: string, entry: SitemapEntry): string {
  const parts = [`<loc>${escapeXml(`${siteUrl}${entry.path}`)}</loc>`];

  if (entry.lastmod) {
    parts.push(`<lastmod>${entry.lastmod}</lastmod>`);
  }

  if (entry.changefreq) {
    parts.push(`<changefreq>${entry.changefreq}</changefreq>`);
  }

  if (entry.priority) {
    parts.push(`<priority>${entry.priority}</priority>`);
  }

  return `<url>${parts.join('')}</url>`;
}

export default defineEventHandler((event) => {
  const { siteUrl } = useRuntimeConfig(event).public;
  const baseUrl = String(siteUrl).replace(/\/+$/, '');
  const urls = STATIC_PAGES.map((entry) => renderUrl(baseUrl, entry)).join('');

  setHeader(event, 'content-type', 'application/xml; charset=utf-8');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].join('\n');
});
