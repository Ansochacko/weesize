/**
 * First-party sponsor slot.
 * The shipped list is empty, so the slot renders nothing and requests nothing.
 * A creative is static HTML: a label and one link. No script, pixel, or cookie.
 */

export type SponsorSlot = 'below-result' | 'preset';

export interface SponsorCreative {
  id: string;
  slot: SponsorSlot;
  /** When slot is "preset", only this preset id shows the creative. */
  presetId?: string;
  href: string;
  title: string;
  text: string;
}

/** Add a creative here to show a labelled slot. Leave empty to show nothing. */
export const SPONSOR_CREATIVES: readonly SponsorCreative[] = [];

function escapeText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function safeHref(href: string): string | null {
  if (href.startsWith('/') && !href.startsWith('//')) return href;
  try {
    const url = new URL(href);
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href;
  } catch {
    return null;
  }
  return null;
}

export function sponsorCreative(
  slot: SponsorSlot,
  presetId?: string,
  creatives: readonly SponsorCreative[] = SPONSOR_CREATIVES,
): SponsorCreative | null {
  return (
    creatives.find((item) => {
      if (item.slot !== slot) return false;
      if (slot === 'preset' && item.presetId !== presetId) return false;
      return safeHref(item.href) !== null && item.title.trim() !== '' && item.text.trim() !== '';
    }) ?? null
  );
}

export function sponsorSlotHtml(
  slot: SponsorSlot,
  presetId?: string,
  creatives: readonly SponsorCreative[] = SPONSOR_CREATIVES,
): string {
  const creative = sponsorCreative(slot, presetId, creatives);
  if (!creative) return '';
  const href = safeHref(creative.href);
  if (!href) return '';
  const external = href.startsWith('http');
  const rel = external ? 'sponsored noopener noreferrer' : 'sponsored';
  const target = external ? ' target="_blank"' : '';
  return `<aside class="sponsor-slot" data-sponsor-slot="${escapeText(slot)}" aria-label="Sponsored"><span class="sponsor-kicker">Sponsored</span><a href="${escapeText(href)}" rel="${rel}"${target}>${escapeText(creative.title)}</a><p>${escapeText(creative.text)}</p></aside>`;
}

export function mountSponsorSlot(parent: HTMLElement, slot: SponsorSlot, presetId?: string): void {
  const html = sponsorSlotHtml(slot, presetId);
  if (!html) return;
  parent.insertAdjacentHTML('beforeend', html);
}
