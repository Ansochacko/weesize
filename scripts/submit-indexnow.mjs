/**
 * Tell IndexNow (Bing and partners) about updated URLs.
 *
 * Not part of `npm run build`. No API secret: the key is the public file
 * public/<key>.txt, which must contain the key and nothing else.
 *
 *   npm run indexnow
 *   npm run indexnow -- https://weesize.com/compress-pdf-to-150kb
 *
 * Builds the URL list from dist/sitemap-en.xml when that file exists.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const host = process.env.INDEXNOW_HOST || 'weesize.com';

function findKey() {
  if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY;
  const publicDir = join(root, 'public');
  const files = readdirSync(publicDir).filter((name) => /^[a-f0-9]{8,128}\.txt$/i.test(name));
  if (files.length !== 1) {
    console.error('Expected exactly one IndexNow key file in public/.');
    process.exitCode = 1;
    return '';
  }
  const key = files[0].replace(/\.txt$/i, '');
  const body = readFileSync(join(publicDir, files[0]), 'utf8').trim();
  if (body !== key) {
    console.error('The IndexNow key file must contain the key itself.');
    process.exitCode = 1;
    return '';
  }
  return key;
}

function urlsFromSitemap() {
  const file = join(root, 'dist', 'sitemap-en.xml');
  if (!existsSync(file)) return [];
  const xml = readFileSync(file, 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]).filter((url) => Boolean(url));
}

const key = findKey();
if (!key) process.exit(1);

const extra = process.argv.slice(2).filter((arg) => arg.startsWith('http'));
const urls = [...new Set([...urlsFromSitemap(), ...extra])].slice(0, 10000);
if (!urls.length) {
  console.error('No URLs. Run npm run build first, or pass absolute URLs.');
  process.exit(1);
}

const keyLocation = `https://${host}/${key}.txt`;
console.log(`Submitting ${urls.length} URLs to IndexNow for ${host}...`);

try {
  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation, urlList: urls }),
  });
  console.log(`IndexNow response: ${response.status} ${response.statusText}`);
  if (!response.ok && response.status !== 202) {
    console.error(await response.text());
    process.exit(1);
  }
} catch (error) {
  console.error('IndexNow request failed:', error instanceof Error ? error.message : error);
  process.exit(1);
}
