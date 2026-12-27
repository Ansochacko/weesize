import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { verificationTags } from '../seo/document';
import { openSpotsHtml, sponsorSlotHtml, type SponsorCreative } from './sponsor-slot';

const sample: SponsorCreative = {
  id: 'example',
  slot: 'below-result',
  href: 'https://example.com/exam-window',
  title: 'Form checklist for this season',
  text: 'A static note under the finished file. No script on this page.',
};

describe('sponsor slot', () => {
  it('renders nothing when no creative is configured', () => {
    expect(sponsorSlotHtml('below-result', undefined, [])).toBe('');
    expect(sponsorSlotHtml('preset', 'ibps-po-photo')).toBe('');
  });

  it('ships one own ad that names its owner, and two open spots, with no outside code', () => {
    const html = sponsorSlotHtml('below-result') + openSpotsHtml();
    expect(html).toContain('have the same owner');
    expect(html.match(/Your ad here/g)).toHaveLength(2);
    expect(html).not.toMatch(/<(script|img|iframe|video)/i);
  });

  it('prints one labelled static link and no third-party code', () => {
    const html = sponsorSlotHtml('below-result', undefined, [sample]);
    expect(html).toContain('Sponsored');
    expect(html).toContain('href="https://example.com/exam-window"');
    expect(html).toContain('rel="sponsored noopener noreferrer"');
    expect(html).not.toMatch(/<script/i);
    expect(html).not.toMatch(/<img/i);
    expect(html).not.toMatch(/<iframe/i);
    expect(sponsorSlotHtml('preset', 'cuet-ug-photo', [sample])).toBe('');
  });

  it('keeps a preset creative on that preset only', () => {
    const preset: SponsorCreative = { ...sample, slot: 'preset', presetId: 'cuet-ug-photo' };
    expect(sponsorSlotHtml('preset', 'cuet-ug-photo', [preset])).toContain('Form checklist');
    expect(sponsorSlotHtml('preset', 'ibps-po-photo', [preset])).toBe('');
    expect(sponsorSlotHtml('below-result', undefined, [preset])).toBe('');
  });

  it('refuses a scriptable href', () => {
    const bad: SponsorCreative = { ...sample, href: 'javascript:alert(1)' };
    expect(sponsorSlotHtml('below-result', undefined, [bad])).toBe('');
  });
});

describe('search console verification', () => {
  it('emits the google token once and skips a tag already in the html', () => {
    const fresh = verificationTags('');
    expect(fresh.match(/google-site-verification/g)).toHaveLength(1);
    expect(fresh).toContain('content="googleacb79945c73fd494"');
    const again = verificationTags(`<head>${fresh}</head>`);
    expect(again).not.toContain('google-site-verification');
    const shell = readFileSync(join(process.cwd(), 'index.html'), 'utf8');
    expect(shell.match(/google-site-verification/g)).toBeNull();
    expect(`${shell}\n${verificationTags(shell)}`.match(/google-site-verification/g)).toHaveLength(1);
  });
});
