import { LASTMOD } from './lastmod-data';

function sourceKey(path: string, kind: string): string {
  if (path.startsWith('presets/')) return 'content/presets';
  if (path.startsWith('guides/')) return 'content/guides';
  if (
    path.startsWith('compress-pdf-to-') ||
    path.startsWith('compress-image-') ||
    path.startsWith('compress-jpg-') ||
    path.startsWith('resize-') ||
    path === 'compress-png' ||
    path === 'reduce-photo-size'
  ) {
    return 'content/sizes.ts';
  }
  if (kind === 'tool') return 'content/tools';
  return 'content/misc.ts';
}

function valid(value: string | undefined): value is string {
  return Boolean(value && /^\d{4}-\d{2}-\d{2}$/.test(value));
}

/** Last content change for a page. Shared template edits bump tool, size, convert, and compare pages. */
export function updatedFor(path: string, kind: string): string {
  const own = LASTMOD[sourceKey(path, kind)];
  const template = LASTMOD['src/seo/document.ts'];
  const toolsCopy = LASTMOD['src/seo/tools-index.ts'];
  const useTemplate = kind === 'tool' || kind === 'size' || kind === 'convert' || kind === 'compare' || kind === 'privacy' || kind === 'usecase' || path === 'tools';
  const dates = [own, useTemplate ? template : undefined, path === 'tools' || kind === 'compare' ? toolsCopy : undefined].filter(valid);
  return dates.sort().at(-1) ?? (valid(LASTMOD.generated) ? LASTMOD.generated : '2026-12-03');
}
