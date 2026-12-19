import { defineEventHandler, setHeader } from 'h3';

export default defineEventHandler((event) => {
  const { siteUrl } = useRuntimeConfig(event).public;
  const baseUrl = String(siteUrl).replace(/\/+$/, '');

  setHeader(event, 'content-type', 'text/plain; charset=utf-8');

  return [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${baseUrl}/sitemap.xml`,
    '',
  ].join('\n');
});
