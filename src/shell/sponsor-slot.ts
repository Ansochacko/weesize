/**
 * First-party sponsor slot.
 * At the top of the home page and below a finished file it shows the owner's own ad and two open spots. It requests nothing.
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
export const SPONSOR_CREATIVES: readonly SponsorCreative[] = [
  {
    id: 'operor',
    slot: 'below-result',
    href: 'https://www.linkedin.com/company/operor-it',
    title: 'Operor: Sharper minds. Smaller bills.',
    text: 'Operor finds remote developers and testers for small software companies. Weesize and Operor have the same owner.',
  },
];

/** Two open places under the finished file. Plain links to our own advertise page. */
export function openSpotsHtml(): string {
  const spot = (n: number) =>
    `<aside class="sponsor-slot" data-open-spot="${n}" aria-label="Ad space ${n}"><span class="sponsor-kicker">Ad space ${n}</span><a href="/advertise">Your ad here</a><p>$80 for 1 month. Contact us to book it.</p></aside>`;
  return `<div class="sponsor-open">${spot(1)}${spot(2)}</div>`;
}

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
  if (html) parent.insertAdjacentHTML('beforeend', html);
  if (slot === 'below-result') parent.insertAdjacentHTML('beforeend', openSpotsHtml());
}
