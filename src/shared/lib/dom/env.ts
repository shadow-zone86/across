import { REDUCED_MOTION_QUERY } from '@/shared/config/site';

export function isClient(): boolean {
  return typeof window !== 'undefined';
}

export function matchesMedia(query: string): boolean {
  if (!isClient() || typeof window.matchMedia !== 'function') {
    return false;
  }

  return window.matchMedia(query).matches;
}

export function prefersReducedMotion(): boolean {
  return matchesMedia(REDUCED_MOTION_QUERY);
}
