import { resolveProjectImage } from '../../../data/projects';
import { resolveBlogImage } from '../../../data/blog';

export function resolveMedia(src: string | undefined): string {
  if (!src) return '';
  return resolveProjectImage(src) || resolveBlogImage(src);
}

export function formatDomain(url: string | undefined): string {
  if (!url) return '';
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return url.replace(/^https?:\/\/(www\.)?/, '').split('/')[0];
  }
}
