export interface JobLink {
  href: string;
  target: string;
  type: string;
  hint: string;
}

export interface ToolsFaq {
  q: string;
  a: string;
}

/** Pages that need a direct link from the homepage and /tools. */
export const CORE_JOBS: JobLink[] = [
  { href: '/compress-pdf-to-150kb', target: '150 KB', type: 'PDF', hint: 'Short forms and letters' },
  { href: '/compress-pdf-to-500kb', target: '500 KB', type: 'PDF', hint: 'Reports with a few figures' },
  { href: '/compress-pdf-to-1mb', target: '1 MB', type: 'PDF', hint: 'Scans and slide exports' },
  { href: '/compress-image-to-100kb', target: '100 KB', type: 'Photo', hint: 'A column photo' },
  { href: '/resize-image-to-50kb', target: '50 KB', type: 'Photo', hint: 'Small JPEG ceiling' },
  { href: '/jpg-to-png', target: 'PNG', type: 'Convert', hint: 'Only when PNG is required' },
  { href: '/presets/india-passport-photo', target: 'Passport', type: 'India', hint: 'Square JPEG, 20–300 KB' },
  { href: '/presets/ssc-photo', target: 'SSC', type: 'Photo', hint: 'JPEG, 20–50 KB' },
  { href: '/alternatives/ilovepdf', target: 'Alternative', type: 'iLovePDF', hint: 'Keep the file on device' },
  { href: '/compare/weesize-vs-ilovepdf', target: 'Compare', type: 'iLovePDF', hint: 'Where the file is processed' },
];

/** Homepage already links 500 KB and 1 MB in the first size grid. */
export const HOME_JOBS: JobLink[] = CORE_JOBS.filter((job) => job.href !== '/compress-pdf-to-500kb' && job.href !== '/compress-pdf-to-1mb');

export const TOOLS_SPECS: Array<{ label: string; value: string }> = [
  { label: 'Runs', value: 'In the browser on this device.' },
  { label: 'Uploads', value: 'None. The file is not sent to a server.' },
  { label: 'Account', value: 'Not required.' },
  { label: 'Price', value: 'Free. No watermark and no daily cap.' },
];

export const TOOLS_DESCRIPTION =
  'Every photo, signature, and PDF tool on Weesize. Exact size targets, free, and processed on your device with no upload.';

export const TOOLS_SUBTITLE = 'Pick the limit you were given. Every tool runs on this device, and nothing is uploaded.';

export const TOOLS_ESSAY = `Weesize is a short list of browser tools for one problem: a form, a portal, or a mailbox wants a file under a stated size, and the file you have is a photo, a signature, or a PDF.

Choose the page that names the limit. Compress PDF to 150 KB is for a one- or two-page grayscale scan, or for a margin under a 200 KB instruction. It is the wrong target for a color photograph of a certificate. Compress PDF to 500 KB fits a short report with a few figures. Compress PDF to 1 MB fits about ten ordinary scan pages or a modest slide export, and it is not a substitute for a portal that printed 200 KB on the form.

Compress image to 100 KB is a column photo. A phone picture has to be scaled down before it will land there. Resize image to 50 KB is the small JPEG ceiling, including the top of the SSC candidate photo window of 20 to 50 KB. India Passport Seva photos are a different rule, up to 300 KB and square, on their own preset page.

JPG to PNG converts a photo to PNG. The conversion is lossless and the file is often larger, so use it when something demands PNG, not when you are trying to shrink. PNG to JPG is the page that makes a photo smaller.

iLovePDF alternative and Weesize vs iLovePDF are for the case where the other site would upload the file. Weesize does not. There is no account. After this page has loaded, the tools keep working with Wi-Fi off. The original file on disk is not overwritten.`;

export const TOOLS_FAQS: ToolsFaq[] = [
  {
    q: 'Which page should I open when a form prints a kilobyte limit?',
    a: 'Match the file type first. A PDF goes to the Compress PDF page that names that ceiling, such as 150 KB, 500 KB, or 1 MB. A photo goes to Compress image to 100 KB or Resize image to 50 KB. An image page will not shrink a PDF.',
  },
  {
    q: 'Do these tools upload the file while they run?',
    a: 'No. Compress, resize, convert, and the signature and ID photo tools run in the browser tab after the page has loaded. The network panel should not show the document leaving the device.',
  },
  {
    q: 'What happens if the file cannot reach the printed number?',
    a: 'Weesize stops when another step would make the scan or the picture unreadable, and it shows the size it actually wrote. Keep that file, or crop the source and try once. A blurred seal is worse than being a little over the line.',
  },
  {
    q: 'Which preset is the Indian passport photo, and which is SSC?',
    a: 'Passport Seva photos use the India passport preset: a square JPEG from 20 KB to 300 KB on a plain white background. SSC candidate photos use the SSC preset: a JPEG from 20 KB to 50 KB. Do not send a passport photo through the 50 KB resize page only because that page exists.',
  },
  {
    q: 'Is a cloud PDF suite the same kind of product as this catalog?',
    a: 'No. A cloud suite receives the file on its servers before it compresses or merges. This catalog does the work on the device. Weesize is also not a page-layout editor. The about page points to BentoPDF for that job.',
  },
];

export const TOOLS_STEPS: [string, string, string] = [
  'Read the limit on the form, then open the card that names that number and file type.',
  'Drop the file. The browser does the work on this device and does not upload it.',
  'Read the size in the status line before you send the download. The original on disk stays put.',
];

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function jobCards(jobs: JobLink[]): string {
  return jobs
    .map(
      (job) =>
        `<a class="popular-size-card" href="${escapeHtml(job.href)}"><span class="size-target">${escapeHtml(job.target)}</span><span class="size-type">${escapeHtml(job.type)}</span><span class="size-hint">${escapeHtml(job.hint)}</span></a>`,
    )
    .join('');
}

export function homeJobsHtml(): string {
  return `<section class="home-jobs" aria-labelledby="home-jobs-title"><h2 id="home-jobs-title">Limits and presets</h2><div class="popular-sizes-grid">${jobCards(HOME_JOBS)}</div></section>`;
}

function specList(): string {
  return TOOLS_SPECS.map((row) => `<div><dt>${escapeHtml(row.label)}</dt><dd>${escapeHtml(row.value)}</dd></div>`).join('');
}

/** Compact block above the tool grid: heading, specs, and links. */
export function toolsIntroHtml(includeHeading: boolean): string {
  const heading = includeHeading ? `<h1>All tools</h1><p class="lede">${escapeHtml(TOOLS_SUBTITLE)}</p>` : '';
  return `<div class="tools-seo">${heading}<section class="spec-block" aria-label="Specifications"><h2>Specifications</h2><p class="spec-lead">Weesize gets a photo, a signature, or a PDF under a stated size in the browser. The file is not uploaded.</p><dl class="spec-list">${specList()}</dl></section><section class="home-jobs" aria-labelledby="tools-jobs-title"><h2 id="tools-jobs-title">Common jobs</h2><div class="popular-sizes-grid">${jobCards(CORE_JOBS)}</div><p class="link-row"><a href="/compress-pdf">Compress PDF</a><a href="/compress-image">Compress image</a><a href="/signature-resizer">Signature resizer</a><a href="/id-photo">ID photo</a><a href="/get-it-accepted">Presets</a><a href="/privacy">Privacy</a></p></section></div>`;
}

/** Longer guide under the tool grid, so the catalog stays near the top. */
export function toolsRestHtml(): string {
  const paragraphs = TOOLS_ESSAY.split(/\n\n/)
    .filter(Boolean)
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join('');
  const faqs = TOOLS_FAQS.map(
    (faq) => `<details><summary>${escapeHtml(faq.q)}</summary><p>${escapeHtml(faq.a)}</p></details>`,
  ).join('');
  return `<div class="tools-seo-rest"><div class="tools-essay">${paragraphs}</div><section class="tools-faq"><h2>Questions</h2>${faqs}</section></div>`;
}
