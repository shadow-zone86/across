export function isExternalHref(href: string): boolean {
  return /^(https?:)?\/\//.test(href) || href.startsWith('mailto:') || href.startsWith('tel:');
}

export function isHttpHref(href: string): boolean {
  return /^https?:\/\//.test(href);
}
