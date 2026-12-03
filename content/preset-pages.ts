import { VERIFIED_PRESETS } from '../src/lib/verified-presets';
import type { Requirement } from '../src/lib/requirements';
import { brandName } from '../src/brand';
import { pageTitle } from '../src/seo/document';
import type { Seed } from './factory';
import { how, localFacts, why } from './factory';
import { PRESET_COPY } from './preset-copy';

const EXTRA_RELATED: Record<string, string[]> = {
  'ibps-po-photo': ['presets/ibps-po-signature', 'presets/ibps-clerk-photo', 'compress-image-to-50kb'],
  'ibps-po-signature': ['presets/ibps-po-photo', 'presets/ibps-clerk-signature', 'resize-signature-to-10kb', 'resize-signature-to-20kb'],
  'ibps-clerk-photo': ['presets/ibps-clerk-signature', 'presets/ibps-po-photo', 'compress-image-to-50kb', 'compress-jpg-to-50kb'],
  'ibps-clerk-signature': ['presets/ibps-clerk-photo', 'presets/ibps-po-signature', 'resize-signature-to-10kb', 'resize-signature-to-20kb'],
  'rrb-ntpc-photo': ['presets/rrb-ntpc-signature', 'resize-signature-to-30kb', 'signature-resizer'],
  'rrb-ntpc-signature': ['presets/rrb-ntpc-photo', 'resize-signature-to-30kb', 'resize-signature-to-20kb'],
  'cuet-ug-photo': ['presets/cuet-ug-signature', 'presets/jee-main-photo', 'presets/neet-photo', 'compress-image-to-200kb'],
  'cuet-ug-signature': ['presets/cuet-ug-photo', 'presets/jee-main-signature', 'resize-signature-to-30kb', 'resize-signature-to-50kb'],
  'oci-card-photo': ['presets/oci-card-signature', 'presets/india-passport-photo', 'compress-image-to-200kb'],
  'oci-card-signature': ['presets/oci-card-photo', 'presets/india-passport-photo', 'resize-signature-to-50kb'],
  'india-passport-photo': ['presets/oci-card-photo', 'presets/oci-card-signature', 'compress-image-to-200kb'],
  'uae-visa-photo': ['presets/schengen-visa-photo', 'presets/us-visa-photo', 'compress-image-to-200kb'],
  'germany-schengen-visa-photo': ['presets/schengen-visa-photo', 'presets/uae-visa-photo', 'compress-image-to-200kb'],
  'schengen-visa-photo': ['presets/germany-schengen-visa-photo', 'presets/us-visa-photo'],
  'australia-visa-photo': ['presets/australia-passport-photo', 'compress-image-to-1mb', 'compress-jpg-to-200kb'],
  'australia-passport-photo': ['presets/australia-visa-photo', 'compress-image-to-1mb'],
};

function relatedFor(preset: Requirement, toolId: string): string[] {
  const signature = preset.documentType.toLowerCase().includes('signature');
  const sizes = signature
    ? ['resize-signature-to-10kb', 'resize-signature-to-20kb', 'resize-signature-to-30kb']
    : ['compress-image-to-50kb', 'compress-image-to-200kb'];
  const links = [toolId, ...(EXTRA_RELATED[preset.id] ?? []), ...sizes, 'compress-pdf', 'get-it-accepted', 'tools'];
  return [...new Set(links)].slice(0, 8);
}

export const presetSeeds: Seed[] = VERIFIED_PRESETS.map((preset) => {
  const req = preset.requirements;
  const dimStr = req.widthMm && req.heightMm
    ? `${req.widthMm}×${req.heightMm} mm`
    : req.minWidth && req.minHeight
    ? `${req.minWidth}×${req.minHeight} px`
    : 'Standard dimensions';

  const sizeStr = req.minBytes && req.maxBytes
    ? `${Math.round(req.minBytes / 1024)}–${Math.round(req.maxBytes / 1024)} KB`
    : req.maxBytes
    ? `under ${Math.round(req.maxBytes / 1024)} KB`
    : 'Standard size';

  const isSig = preset.documentType.toLowerCase().includes('signature');
  const toolId = isSig ? 'signature-resizer' : 'id-photo';

  const essay = `${preset.country} ${preset.documentType} official specifications. Verified against official documentation from ${preset.organization} (${preset.portal}). Requirements: Dimensions ${dimStr}, File size ${sizeStr}, Format ${req.formats.map((f) => f.replace('image/', '').toUpperCase()).join(' or ')}, Background: ${req.background ?? 'Specified by office'}.\n\nOfficial requirement last checked: ${preset.lastVerified}. Verified source: ${preset.sourceUrl}. ${req.notes}\n\n${brandName()} crops and resizes your file to these exact specifications directly in your browser. No files are uploaded to any server.`;

  const shortCountry = preset.country.replace(/\s*\(.*?\)/, '');
  const h1 = `${shortCountry} ${preset.documentType}`;
  const title = pageTitle(h1);
  const description = `${shortCountry} ${preset.documentType} rules: ${dimStr}, ${sizeStr}. Resize without upload in your browser.`.slice(0, 155);
  const copy = PRESET_COPY[preset.id];

  return {
    path: `presets/${preset.id}`,
    kind: 'tool',
    h1,
    keyword: `${shortCountry.toLowerCase()} ${preset.documentType.toLowerCase()}`,
    title,
    description: copy?.description ?? description,
    toolId,
    essay: copy?.essay ?? essay,
    steps: copy?.steps ?? how(h1),
    points: copy?.points ?? why(`the specifications for ${preset.country} ${preset.documentType} are verified against official government guidelines.`),
    facts: copy?.facts ?? localFacts(
      `${preset.country} ${preset.documentType}`,
      `Verified for ${preset.country} ${preset.documentType} against ${preset.organization} (${preset.portal}) on ${preset.lastVerified}.`,
      `Official specifications for ${preset.country} ${preset.documentType}: ${dimStr}, ${sizeStr}, ${req.formats.join(' or ')}.`,
      `Processed 100% on this device using client-side WebAssembly and canvas with zero upload for ${preset.country} ${preset.documentType}.`,
    ),
    ...(copy?.faqs ? { faqs: copy.faqs } : {}),
    related: relatedFor(preset, toolId),
    guides: ['guides/is-it-safe-to-upload-pdfs', 'guides/how-to-check-a-tool-does-not-upload'],
    intent: 'commercial',
    priority: 1,
    keywords: copy?.keywords ?? [
      `${preset.country.toLowerCase()} ${preset.documentType.toLowerCase()}`,
      `${preset.id.replaceAll('-', ' ')}`,
      `${preset.portal.toLowerCase()} upload size`,
    ],
  };
});
