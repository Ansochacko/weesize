import type { SeoPage } from './document';
import { VERIFIED_PRESETS } from '../lib/verified-presets';
import { TOOLS_SPECS } from './tools-index';

export interface SpecRow {
  label: string;
  value: string;
}

const CANONICAL_LABEL: Record<string, string> = {
  'offline-pdf-tools': 'Offline PDF tools',
  'pdf-tools-no-signup': 'PDF tools with no sign-up',
  'compress-pdf-without-uploading': 'Compress PDF without uploading',
};

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function kbLabel(kb: number): string {
  return kb >= 1024 && kb % 1024 === 0 ? `${kb / 1024} MB` : `${kb} KB`;
}

function bytesLabel(bytes: number): string {
  if (bytes % (1024 * 1024) === 0) return `${bytes / (1024 * 1024)} MB`;
  if (bytes % 1024 === 0) return `${bytes / 1024} KB`;
  return `${Math.round(bytes / 1024)} KB`;
}

function presetRows(page: SeoPage): SpecRow[] | null {
  if (!page.path.startsWith('presets/')) return null;
  const preset = VERIFIED_PRESETS.find((item) => page.path === `presets/${item.id}`);
  if (!preset) return null;
  const req = preset.requirements;
  const frame = req.widthMm && req.heightMm ? `${req.widthMm}×${req.heightMm} mm` : 'See the notes on this page';
  const pixels =
    req.minWidth && req.minHeight
      ? `${req.minWidth}×${req.minHeight} px minimum${req.maxWidth && req.maxHeight ? `, up to ${req.maxWidth}×${req.maxHeight} px` : ''}`
      : 'Pixel band is in the notes';
  const size =
    req.minBytes && req.maxBytes
      ? `${bytesLabel(req.minBytes)} to ${bytesLabel(req.maxBytes)}`
      : req.maxBytes
        ? `Up to ${bytesLabel(req.maxBytes)}`
        : 'See the notes';
  const format = req.formats.map((item) => item.replace('image/', '').toUpperCase()).join(', ');
  return [
    { label: 'Document', value: `${preset.country} ${preset.documentType}` },
    { label: 'File size', value: size },
    { label: 'Frame', value: frame },
    { label: 'Pixels', value: pixels },
    { label: 'Format', value: format },
    { label: 'Background', value: req.background ?? 'See the notes' },
    { label: 'Checked', value: `${preset.lastVerified} · ${preset.organization}` },
    { label: 'Processing', value: 'On this device. The photo is not uploaded.' },
  ];
}

export function specRows(page: SeoPage): SpecRow[] {
  const preset = presetRows(page);
  if (preset) return preset;
  if (page.path === 'tools') return TOOLS_SPECS;
  if (page.kind === 'privacy') {
    return [
      { label: 'Uploads', value: 'None. The file stays in this browser tab.' },
      { label: 'Account', value: 'Not required.' },
      { label: 'Offline', value: 'After the page loads, Wi-Fi can be off.' },
      { label: 'Check', value: 'The network panel should show no upload of the document.' },
    ];
  }
  if (page.path.startsWith('compress-pdf-on-')) {
    return [
      { label: 'Tool', value: 'Compress PDF' },
      { label: 'Device', value: page.h1.replace('Compress a PDF on ', '').replace('Compress PDF on ', '') },
      { label: 'Processing', value: 'In the browser on that device. Nothing is uploaded.' },
      { label: 'Install', value: 'No app and no account.' },
    ];
  }
  if (page.kind === 'size' && page.presetKb) {
    const file = page.path.includes('pdf')
      ? 'PDF'
      : page.path.includes('signature')
        ? 'Signature, JPEG'
        : page.presetMime === 'image/png'
          ? 'PNG'
          : page.presetMime === 'image/webp'
            ? 'WebP'
            : 'JPEG, unless the page names another format';
    const change = page.path.startsWith('resize-')
      ? 'Scales the long edge down from 1920 px, then searches encode quality, until the file fits or the smallest pass is reached.'
      : 'Recompresses pictures toward the target and stops if another step would make the subject unreadable.';
    return [
      { label: 'Target', value: `${kbLabel(page.presetKb)} or smaller` },
      { label: 'File', value: file },
      { label: 'What changes', value: change },
      { label: 'Original', value: 'Left on disk. You download a new file.' },
      { label: 'Processing', value: 'In this browser. Nothing is uploaded.' },
      { label: 'Price', value: 'Free. No account and no watermark.' },
    ];
  }
  if (page.kind === 'convert' && page.presetMime) {
    const output = page.presetMime === 'image/png' ? 'PNG' : page.presetMime === 'image/webp' ? 'WebP' : 'JPEG';
    return [
      { label: 'Output', value: output },
      { label: 'Input', value: page.h1.split(' to ')[0] ?? 'Image' },
      {
        label: 'Size',
        value:
          output === 'PNG'
            ? 'Often larger than the JPEG. PNG does not shrink a photo.'
            : 'A new encode on this device. Camera location data is not copied.',
      },
      { label: 'Processing', value: 'In this browser. Nothing is uploaded.' },
      { label: 'Price', value: 'Free. No account and no watermark.' },
    ];
  }
  if (page.kind === 'compare') {
    return [
      { label: 'Where it runs', value: 'Weesize: in your browser. The other product: on its servers.' },
      { label: 'Upload', value: 'Weesize does not upload the file.' },
      { label: 'Size control', value: 'A kilobyte or megabyte target, not only a named preset.' },
      { label: 'Account', value: 'None on Weesize.' },
      { label: 'Price', value: 'Free. No watermark.' },
    ];
  }
  if (page.toolId) {
    const file =
      page.toolId === 'compress'
        ? 'PDF'
        : page.toolId === 'signature-resizer'
          ? 'Signature photo'
          : page.toolId === 'id-photo'
            ? 'ID photo'
            : 'Photo or PDF';
    return [
      { label: 'Tool', value: page.h1 },
      { label: 'File', value: file },
      { label: 'Processing', value: 'In this browser. Nothing is uploaded.' },
      { label: 'Offline', value: 'Works after the page has loaded, including with Wi-Fi off.' },
      { label: 'Price', value: 'Free. No account and no watermark.' },
    ];
  }
  return [];
}

export function specLead(page: SeoPage): string {
  if (page.path.startsWith('presets/')) {
    const checked = specRows(page).find((row) => row.label === 'Checked');
    return checked
      ? `Checked ${checked.value.split(' · ')[0]}. The figures in this box are the limits the tool enforces. The photo is not uploaded.`
      : '';
  }
  if (page.kind === 'size' && page.presetKb) {
    const label = kbLabel(page.presetKb);
    if (page.path.startsWith('resize-signature')) {
      return `The signature JPEG aims at ${label}. Keep the ink dark. This page is not a portrait target, and the file is not uploaded.`;
    }
    if (page.path.startsWith('resize-')) {
      return `Resizing to ${label} scales the picture down from a 1920 px working edge and searches JPEG quality. The download can still land above ${label}. Nothing is uploaded.`;
    }
    if (page.path.includes('pdf')) {
      return `The PDF should come back at ${label} or smaller. Pictures inside it are recompressed. Text that is real text is not retyped. If the scan would turn muddy, the tool stops and shows the size it reached.`;
    }
    return `The new image should be ${label} or smaller. The browser scales the long edge and searches encode quality. A file already under the target is left alone. Nothing is uploaded.`;
  }
  if (page.path === 'jpg-to-png') {
    return 'PNG output is lossless. A JPEG has no transparency to keep, and the PNG is often larger than the JPEG. Use PNG to JPG or Compress image when the goal is a smaller file. Nothing is uploaded.';
  }
  if (page.kind === 'convert') {
    return 'The browser decodes the picture and writes a new file on this device. The original on disk is not overwritten, and nothing is uploaded.';
  }
  if (page.kind === 'compare') {
    return 'Weesize reads the file in the browser. The named suite reads it on a server. This page does not upload the file.';
  }
  if (page.kind === 'privacy') {
    return 'The file is handled in this tab. There is no upload request for the document, and no account is required.';
  }
  if (page.toolId) {
    return `${page.h1} runs in this browser. The file is not uploaded, and you do not need an account.`;
  }
  return '';
}

export function hasSoftwareApplication(page: SeoPage): boolean {
  return Boolean(page.toolId) || page.path === 'tools' || page.kind === 'compare' || page.kind === 'size' || page.kind === 'convert';
}

export function introHtml(page: SeoPage): string {
  const label = page.canonicalPath ? CANONICAL_LABEL[page.canonicalPath] : undefined;
  const note =
    page.canonicalPath && label
      ? `<p class="canonical-note">You opened “${escapeHtml(page.h1)}”. The maintained write-up is <a href="/${escapeHtml(page.canonicalPath)}">${escapeHtml(label)}</a>. This address still opens the same on-device tool.</p>`
      : '';
  const rows = specRows(page);
  const lead = specLead(page);
  if (!rows.length && !note) return '';
  const list = rows.length
    ? `<section class="spec-block" aria-label="Specifications"><h2>Specifications</h2>${lead ? `<p class="spec-lead">${escapeHtml(lead)}</p>` : ''}<dl class="spec-list">${rows
        .map((row) => `<div><dt>${escapeHtml(row.label)}</dt><dd>${escapeHtml(row.value)}</dd></div>`)
        .join('')}</dl></section>`
    : '';
  return `${note}${list}`;
}
