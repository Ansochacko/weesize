import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { brand, brandName } from '../brand';
import { AWAITING_OFFICIAL_SOURCES, allPages, indexablePages, LOCALES, sitemapPages } from '../../content/site';
import { jaccard, jsonLd, pageText, pageTitle, shingles, wordCount } from './document';
import { hrefFor, targetFromPath, TOOL_SLUG } from './routes';
import { robotsTxt, AI_SEARCH_CRAWLERS } from './robots';
import { specRows } from './specs';
import { CORE_JOBS, HOME_JOBS } from './tools-index';

describe('seo pages', () => {
  const pages = indexablePages();

  it('uses the brand name in every title', () => {
    expect(pageTitle('Compress PDF', 'Testname')).toBe('Compress PDF — Testname');
    for (const page of pages) expect(page.title.endsWith(brandName())).toBe(true);
  });

  it('keeps titles, descriptions, and FAQ answers unique and within limits', () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    const answers = new Set<string>();
    for (const page of pages) {
      expect(page.title.length).toBeLessThanOrEqual(60);
      expect(page.description.length).toBeLessThanOrEqual(155);
      expect(page.description.toLowerCase()).toMatch(/no upload|without upload|never uploaded|never leave|stay on your device|processed on your device|free/);
      expect(titles.has(page.title), `${page.path}: ${page.title}`).toBe(false);
      expect(descriptions.has(page.description)).toBe(false);
      titles.add(page.title);
      descriptions.add(page.description);
      expect(page.faqs).toHaveLength(5);
      for (const faq of page.faqs) {
        expect(answers.has(faq.a), `${page.path}: ${faq.a.slice(0, 140)}`).toBe(false);
        answers.add(faq.a);
      }
      expect(wordCount(pageText(page)), page.path || 'home').toBeGreaterThanOrEqual(150);
    }
  });

  it('flags pages whose text is more than 70% similar', () => {
    const bags = pages.map((page) => ({ path: page.path || 'home', bag: shingles(pageText(page)) }));
    const hits: string[] = [];
    for (let i = 0; i < bags.length; i += 1) {
      for (let j = i + 1; j < bags.length; j += 1) {
        const score = jaccard(bags[i]!.bag, bags[j]!.bag);
        if (score > 0.7) hits.push(`${bags[i]!.path} ~ ${bags[j]!.path} ${score.toFixed(2)}`);
      }
    }
    expect(hits).toEqual([]);
  });

  it('has no orphan indexable pages and no broken internal links', () => {
    const byPath = new Map(pages.map((page) => [page.path, page]));
    const footer = pages.filter((page) => page.kind === 'tool' || ['guides', 'privacy', 'brand', 'sitemap', 'press', 'tools', 'advertise'].includes(page.path)).map((page) => page.path);
    const links = new Map<string, string[]>();
    for (const page of pages) {
      const out = [...page.related, ...page.neighbors, ...page.guides, ...footer];
      if (page.path !== '') out.push('');
      links.set(page.path, out);
    }
    const seen = new Set<string>(['']);
    const queue: Array<{ path: string; depth: number }> = [{ path: '', depth: 0 }];
    while (queue.length) {
      const current = queue.shift();
      if (!current || current.depth >= 3) continue;
      for (const next of links.get(current.path) ?? []) {
        if (seen.has(next) || !byPath.has(next)) continue;
        seen.add(next);
        queue.push({ path: next, depth: current.depth + 1 });
      }
    }
    const orphans = pages.filter((page) => !seen.has(page.path)).map((page) => page.path || 'home');
    expect(orphans).toEqual([]);
    for (const page of pages) {
      for (const link of [...page.related, ...page.neighbors, ...page.guides]) {
        expect(byPath.has(link), `${page.path} -> ${link}`).toBe(true);
      }
    }
  });

  it('validates JSON-LD shape for schema.org types', () => {
    for (const page of pages) {
      const data = jsonLd(page, [{ name: 'Home', path: '' }]);
      expect(data['@context']).toBe('https://schema.org');
      const graph = data['@graph'] as Array<Record<string, unknown>>;
      expect(graph.some((node) => node['@type'] === 'BreadcrumbList')).toBe(true);
      if (page.kind === 'home') {
        const org = graph.find((node) => node['@type'] === 'Organization');
        expect(org?.name).toBe('Weesize');
        expect(org?.url).toBe('https://weesize.com');
        expect(String(org?.logo)).toBe('https://weesize.com/brand/mark-color.svg');
        expect(org?.description).toBe('Weesize is a free, open-source tool that compresses photos, signatures and PDFs to an exact file size in your browser, without uploading files.');
        expect(org?.sameAs).toEqual([
          'https://github.com/Ansochacko/weesize',
          'https://www.instagram.com/weesize',
          'https://www.facebook.com/weesize',
        ]);

        const site = graph.find((node) => node['@type'] === 'WebSite');
        expect(site?.name).toBe('Weesize');
        expect(site?.url).toBe('https://weesize.com');
        expect(String(site?.logo)).toBe('https://weesize.com/brand/mark-color.svg');
        expect(site?.description).toBe('Weesize is a free, open-source tool that compresses photos, signatures and PDFs to an exact file size in your browser, without uploading files.');
        expect(site?.sameAs).toEqual([
          'https://github.com/Ansochacko/weesize',
          'https://www.instagram.com/weesize',
          'https://www.facebook.com/weesize',
        ]);
      }
      if (page.path === 'about') {
        const paragraphs = page.essay.split(/\n+/).filter(Boolean);
        expect(paragraphs[0]).toBe('Weesize is a free, open-source tool that compresses photos, signatures and PDFs to an exact file size in your browser, without uploading files.');
        expect(paragraphs[1]).toContain('students and job applicants resizing photos, signatures and PDFs for online forms');
        expect(paragraphs[1]).toContain('private file compression');
        expect(page.essay).toContain('https://github.com/Ansochacko/weesize');
        expect(page.essay).toContain('https://www.instagram.com/weesize');

        const code = graph.find((node) => node['@type'] === 'SoftwareSourceCode');
        expect(code?.name).toBe(brand.name);
        expect(code?.programmingLanguage).toBe('TypeScript');
      }
      if (page.toolId) {
        const app = graph.find((node) => node['@type'] === 'WebApplication');
        expect(app?.applicationCategory).toBe('UtilitiesApplication');
        expect(app?.operatingSystem).toBe('Any (web browser)');
        expect(app?.isAccessibleForFree).toBe(true);
        const offers = app?.offers as { price: string };
        expect(offers.price).toBe('0');
        expect(Array.isArray(app?.featureList)).toBe(true);
      }
      if (page.toolId || page.path === 'tools' || page.kind === 'compare' || page.kind === 'size' || page.kind === 'convert') {
        const software = graph.find((node) => node['@type'] === 'SoftwareApplication');
        expect(software?.name, page.path || 'home').toBe(page.h1);
        expect(software?.isAccessibleForFree).toBe(true);
        expect(Array.isArray(software?.additionalProperty)).toBe(true);
        expect(software?.url).toBe(`https://weesize.com/${page.canonicalPath ?? page.path}`);
      }
      if (page.faqs.length) {
        const faq = graph.find((node) => node['@type'] === 'FAQPage');
        const main = faq?.mainEntity as Array<Record<string, unknown>>;
        expect(main.length).toBe(page.faqs.length);
        expect(main[0]?.['@type']).toBe('Question');
      }
      if (page.kind === 'guide') {
        const article = graph.find((node) => node['@type'] === 'Article');
        expect(article?.headline).toBe(page.h1);
        expect(article?.dateModified).toBe(page.updated);
      }
    }
  });

  it('maps public slugs onto real tools and keeps drafts out of the index', () => {
    expect(hrefFor('compress')).toBe('/compress-pdf');
    expect(targetFromPath('/compress-pdf-to-100kb')?.pdfTargetKb).toBe(100);
    expect(targetFromPath('/jpg-to-png')?.imageMime).toBe('image/png');
    expect(Object.keys(TOOL_SLUG).length).toBeGreaterThanOrEqual(15);
    const drafts = allPages().filter((page) => !page.reviewed);
    expect(drafts.length).toBeGreaterThan(0);
    expect(drafts.every((page) => page.noindex)).toBe(true);
    expect(indexablePages().every((page) => page.lang === 'en')).toBe(true);
    expect(LOCALES).toHaveLength(20);
    expect(AWAITING_OFFICIAL_SOURCES.length).toBeGreaterThan(0);
  });

  it('publishes AI crawler rules, llms.txt, and current sitemap dates', () => {
    const robots = robotsTxt('https://weesize.com');
    expect(readFileSync(new URL('../../public/robots.txt', import.meta.url), 'utf8')).toBe(robots);
    for (const crawler of AI_SEARCH_CRAWLERS) expect(robots).toContain(`User-agent: ${crawler}`);
    expect(robots).toContain('Disallow: /dev');
    expect(robots).toContain('Sitemap: https://weesize.com/sitemap.xml');
    const llms = readFileSync(new URL('../../public/llms.txt', import.meta.url), 'utf8');
    expect(llms).toContain('Files are not uploaded');
    expect(llms).toContain('https://weesize.com/compress-pdf-to-150kb');
    expect(llms).toContain('https://weesize.com/presets/india-passport-photo');
    expect(llms).toContain('https://weesize.com/presets/ssc-photo');
    const home = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
    expect(home).toContain('id="home-jobs"');
    const dates = new Set(pages.map((page) => page.updated));
    expect(dates.size).toBeGreaterThan(1);
    expect(pages.find((page) => page.path === 'compress-pdf-to-1mb')?.updated).not.toBe('2026-09-27');
    for (const page of pages) expect(page.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('keeps thin aliases out of the sitemap and gives size pages quotable specs', () => {
    const listed = new Set(sitemapPages().map((page) => page.path));
    expect(listed.has('pdf-compressor-offline')).toBe(false);
    expect(listed.has('offline-pdf-tools')).toBe(true);
    expect(listed.has('compress-pdf-to-150kb')).toBe(true);
    const byPath = new Map(pages.map((page) => [page.path, page]));
    for (const page of pages) {
      if (!page.canonicalPath) continue;
      expect(page.canonicalPath).not.toBe(page.path);
      expect(byPath.get(page.canonicalPath)?.canonicalPath).toBeUndefined();
      expect(listed.has(page.canonicalPath)).toBe(true);
    }
    const pdf = pages.find((page) => page.path === 'compress-pdf-to-150kb');
    const image = pages.find((page) => page.path === 'resize-image-to-50kb');
    const passport = pages.find((page) => page.path === 'presets/india-passport-photo');
    expect(pdf && specRows(pdf).some((row) => row.value.includes('150 KB'))).toBe(true);
    expect(image && specRows(image).some((row) => row.label === 'Target')).toBe(true);
    expect(passport && specRows(passport).some((row) => row.label === 'Checked')).toBe(true);
    for (const job of [...CORE_JOBS, ...HOME_JOBS]) expect(byPath.has(job.href.slice(1)), job.href).toBe(true);
  });
});
