import { localFacts, why, type Seed } from './factory';
import { IMAGE_SIZE_SLUGS, PDF_SIZE_SLUGS } from '../src/seo/routes';

function label(kb: number): string {
  return kb >= 1024 && kb % 1024 === 0 ? `${kb / 1024} MB` : `${kb} KB`;
}

function neighbors(slug: string, family: string[]): string[] {
  const index = family.indexOf(slug);
  return [family[index - 1], family[index + 1]].filter((item): item is string => Boolean(item));
}

const PDF_KB: Record<string, number> = {
  'compress-pdf-to-20kb': 20,
  'compress-pdf-to-50kb': 50,
  'compress-pdf-to-100kb': 100,
  'compress-pdf-to-150kb': 150,
  'compress-pdf-to-200kb': 200,
  'compress-pdf-to-300kb': 300,
  'compress-pdf-to-500kb': 500,
  'compress-pdf-to-1mb': 1024,
  'compress-pdf-to-2mb': 2048,
  'compress-pdf-to-5mb': 5120,
  'compress-pdf-to-10mb': 10240,
};

const PDF_SCENE: Record<string, string> = {
  'compress-pdf-to-20kb':
    'Twenty kilobytes is a short plain-text note, not a photograph of a page. A one-page letter exported from a word processor can land near it. A phone picture of the same letter usually cannot, because sharp pixels weigh more than 20 KB. Use this target for a tiny text PDF. A 50-page packet or a color scan will not reach it while the words stay legible, and the tool should stop rather than blur the page into compliance.',
  'compress-pdf-to-50kb':
    'Fifty kilobytes fits a one-page text letter and sometimes a very clean black-and-white scan of a short form. It does not fit a color photo of an identity page at a size a person can check. If the source is already a text export, Light or Recommended is enough. If it is a camera scan, expect to miss 50 KB. Keep the readable file and show the size you actually achieved.',
  'compress-pdf-to-100kb':
    'One hundred kilobytes is what people type when a form says “small PDF” and never defines small. A one- or two-page grayscale scan of a typed form can approach it. A color photo of a certificate often cannot unless it is cropped tight. This page sets 100 KB as the goal. It will not claim the download is 100 KB if the pages do not get there. A muddy seal is worse than a 180 KB file a clerk can read.',
  'compress-pdf-to-150kb':
    'One hundred and fifty kilobytes is a tight PDF ceiling. It fits a one-page or two-page grayscale scan of a typed form, a letter with a small logo, or a certificate that is mostly white. It does not fit a color photo of a document, a multi-page transcript shot on a phone, or a slide deck. If the instructions say “under 200 KB”, 150 KB leaves a margin for the portal’s own rounding. If they say 100 KB, use the 100 KB page. This page will not pretend a 150 KB file meets a 100 KB rule.\n\nWhat changes is the pictures inside the PDF. A letter exported from a word processor keeps its text as text, so the words stay sharp. A camera scan is already pixels, so that scan is reduced until the file fits or until another step would make a stamp or a signature unreadable. When the floor sits above 150 KB, keep that file and read the size in the status line. A blurred seal is worse than a file a clerk rejects for size.\n\nUse 150 KB for short application attachments. A report with charts belongs on the 500 KB page. A packet you will email, where the figures should stay closer to the original, belongs on the 1 MB page. The original on disk is not overwritten.',
  'compress-pdf-to-200kb':
    'Two hundred kilobytes covers a short grayscale letter and sometimes three clean pages. It is large enough that body text and a signature can stay sharp, and small enough for a slow mailbox. Color photos of whiteboards will overshoot. Prefer this over 20 KB whenever a person has to read the page. The original is kept if the new file is not actually smaller.',
  'compress-pdf-to-300kb':
    'Three hundred kilobytes suits a four- or five-page text packet, or two careful grayscale scans. It is a poor target for a photo deck; those belong nearer a megabyte if the pictures matter. Use 300 KB when someone said “a few hundred kilobytes” and the source is mostly words. The compressor will not throw away the text to hit the number. Files already under 300 KB should be left alone.',
  'compress-pdf-to-500kb':
    'Five hundred kilobytes is a working size for a short report: several pages of text plus two or three figures, or about six grayscale scans of ordinary pages. It is roomy next to a 150 KB form and tight next to a set of phone photos pasted into a PDF. Charts and line diagrams usually survive here because the byte budget can keep edges. A full-bleed color photograph on every page will not.\n\nPick 500 KB when someone asked for about half a megabyte, or when a 2 MB scan is rude but the pictures still need to be recognizable. Start from the original export. If the PDF is already under 500 KB, do not run it again. Recompressing a small file does not add detail.\n\nThis is the wrong page for a passport photo, which is an image preset, and the wrong page for a 100 KB upload box. When the only goal is a lighter email file and the figures should stay closer to the original, use the 1 MB page. When the form printed 150 KB or “under 200 KB”, use the 150 KB page instead of hoping 500 KB will be accepted.',
  'compress-pdf-to-1mb':
    'One megabyte holds a modest slide export or roughly ten scan pages that are not huge color photos. Choose it when a packet should feel light in an inbox and a chart should still look like itself. It is larger than the 150 KB and 500 KB form targets on purpose. Do not use it to satisfy a portal that printed 200 KB on the form.\n\nA file that is already under 1 MB does not need this page. A 40 MB photo PDF moves toward 1 MB only by making the photos smaller. Text that was real text stays text. If the “text” is a photograph of a page, it shrinks like a photo. Read one heading and one figure after download. If the figure is mush, stop at the higher size the tool reached instead of exporting again.\n\nOne megabyte is also a practical target before you attach a PDF to mail or a chat when you want the send to be quick. This page does not invent a vendor’s maximum. For a longer photo packet, the 2 MB page leaves more of the picture intact. For a half-megabyte report, use 500 KB.',
  'compress-pdf-to-2mb':
    'Two megabytes is enough for a longer scanned packet or a short photo essay inside a PDF. Recommended compression cleans phone photos here without the brittle look of a tiny target. Use 2 MB for something you will read on a laptop, not for a form that asked for a stamp-sized upload. Efficient text pages will barely move, and that is the correct outcome.',
  'compress-pdf-to-5mb':
    'Five megabytes is a large but reasonable size for a design review: several color pages, a portfolio excerpt, a long notebook scan. It is the wrong goal if a form asked for 100 KB. Use it to stop a 40 MB photo PDF from being rude while the images stay recognizable. Start with Recommended and go stronger only if you are still well above 5 MB.',
  'compress-pdf-to-10mb':
    'Ten megabytes is a ceiling for a big packet, not a diet. A photo set or a long color scan can aim here so it moves more politely without looking like a thumbnail. A 12 MB file that is “all text” usually hides images or a broken export; Repair PDF or a fresh export may matter more than another squeeze. Ten megabytes will not make a 200-page scan tiny. It makes an oversized one less oversized.',
};

import type { Faq } from '../src/seo/document';

const CUSTOM_SIZE_FAQS: Record<string, Faq[]> = {
  'compress-pdf-to-100kb': [
    {
      q: 'How do I compress a PDF to under 100 KB without losing text readability?',
      a: 'Add your PDF to the Weesize compressor. The client-side engine re-encodes scanned images to optimal resolution while preserving vector text and fonts intact. Because text streams remain untouched, words stay completely sharp at 100 KB.',
    },
    {
      q: 'Can a multi-page scanned document reach 100 KB?',
      a: 'A clean 1 to 2 page grayscale document can reach 100 KB comfortably. However, a multi-page color scan may require aggressive downsampling; if reaching 100 KB would make signatures unreadable, Weesize stops at the safe quality floor.',
    },
    {
      q: 'Why did my file land at 115 KB instead of exactly 100 KB?',
      a: 'Weesize treats 100 KB as a target ceiling, not a destructive cutoff. If compressing pictures further would blur essential numbers or stamps into illegibility, the compressor delivers the smallest readable copy rather than corrupting data.',
    },
    {
      q: 'Is it safe to compress confidential financial or legal forms to 100 KB here?',
      a: 'Yes. All compression operations run locally inside your browser via WebAssembly. Your confidential forms, contracts, and tax documents are never uploaded to remote servers, stored in databases, or viewed by third parties.',
    },
    {
      q: 'Can I use this 100 KB PDF compressor completely offline without Wi-Fi?',
      a: 'Yes. Because Weesize operates entirely client-side, you can load the page once, turn off your internet or switch to airplane mode, and compress files offline. The file processing never makes a network request.',
    },
  ],
  'compress-pdf-to-200kb': [
    {
      q: 'How do I reduce a PDF to 200 KB for government or job application portals?',
      a: 'Many civil service and job portals enforce a 200 KB attachment cap. Select your PDF on this page; Weesize automatically sets the compression target to 200 KB and shrinks embedded scans to fit the portal ceiling.',
    },
    {
      q: 'What types of documents can realistically fit under 200 KB?',
      a: 'Typical 2 to 4 page resumes, letters of recommendation, and grayscale certificates fit easily under 200 KB. High-resolution color photos of diplomas may need tight cropping to fit within 200 KB.',
    },
    {
      q: 'Will shrinking a PDF to 200 KB remove digital signatures or form fields?',
      a: 'No. Weesize optimizes image streams and redundant object structures without stripping interactive form elements or standard PDF text streams. Your document structure remains fully intact.',
    },
    {
      q: 'What happens if my file is already smaller than 200 KB?',
      a: 'If your document is already below 200 KB, Weesize detects this and returns the original file untouched. We never recompress or degrade an already compliant file.',
    },
    {
      q: 'Does compressing to 200 KB require an account or credit card?',
      a: 'No account, sign-up, or payment is required. All tools on Weesize are free forever with no daily document caps or hidden upgrade gates.',
    },
  ],
  'compress-pdf-to-500kb': [
    {
      q: 'How do I compress a PDF report to 500 KB for email attachments?',
      a: 'Select or drag your report into the compressor. The target is preset to 500 KB. The browser-based engine optimizes photographic figures and diagram bitmaps to deliver an email-friendly file.',
    },
    {
      q: 'Will charts and technical diagrams stay readable at 500 KB?',
      a: 'Yes. At 500 KB, there is ample byte budget for clean charts, diagrams, and corporate letterheads. The compressor balances compression ratio with edge sharpness so fine lines remain distinct.',
    },
    {
      q: 'Can I compress large 50 MB PDFs down to 500 KB?',
      a: 'If the 50 MB file consists of uncompressed scans or high-res photos, our Strong compression mode can often achieve a 90%+ size reduction toward 500 KB while keeping text perfectly legible.',
    },
    {
      q: 'Does Weesize place a watermark on the 500 KB output?',
      a: 'Never. Weesize produces clean, unmodified PDF documents without watermarks, stamps, or promotional links added to your pages.',
    },
    {
      q: 'How does client-side 500 KB compression protect my data?',
      a: 'Traditional PDF sites upload your document across the internet to their servers. Weesize processes the PDF entirely inside your browser local memory, ensuring zero data transmission.',
    },
  ],
  'compress-pdf-to-1mb': [
    {
      q: 'Why compress a PDF to 1 MB?',
      a: 'One megabyte is the standard safety threshold for corporate email systems and automated submission gateways. Files under 1 MB rarely bounce or trigger spam attachment filters.',
    },
    {
      q: 'What fits comfortably in a 1 MB PDF file?',
      a: 'A 1 MB PDF easily accommodates 10 to 20 pages of mixed text and color diagrams, or a comprehensive presentation slide deck exported from PowerPoint or Keynote.',
    },
    {
      q: 'How does Weesize achieve 1 MB compression faster than other sites?',
      a: 'Because files are processed directly on your computer or mobile device without uploading across slow network uplinks, processing completes in milliseconds without server queues.',
    },
    {
      q: 'Will bookmarks and page numbers remain when compressing to 1 MB?',
      a: 'Yes. Document outlines, bookmarks, annotations, and internal links are preserved during the image optimization pass.',
    },
    {
      q: 'Can I run this 1 MB compression tool on an iPhone or Android phone?',
      a: 'Yes. Weesize is built with responsive client-side WebAssembly that works smoothly in mobile Safari, Chrome, and Firefox on iOS and Android devices.',
    },
  ],
  'compress-pdf-to-150kb': [
    {
      q: 'How do I compress a PDF to 150 KB for an application?',
      a: 'Add your PDF file to the Weesize compressor. The tool sets a 150 KB target ceiling and optimizes embedded images and objects in your browser while keeping vector text sharp and readable.',
    },
    {
      q: 'Will compressing to 150 KB blur my document text or signature?',
      a: 'No. Vector text streams and font glyphs are preserved losslessly. Only embedded photographic scans are downsampled to fit the 150 KB budget.',
    },
    {
      q: 'Is it safe to compress confidential legal documents to 150 KB here?',
      a: 'Yes. All compression operations run locally inside your browser WebAssembly sandbox with zero data transmission to external servers.',
    },
    {
      q: 'What if my PDF cannot reach 150 KB while staying legible?',
      a: 'Weesize stops compression at a safe readability floor to prevent blurry or illegible pages, returning the smallest readable copy.',
    },
    {
      q: 'Can I compress a PDF to 150 KB offline without an internet connection?',
      a: 'Yes. Once the page is loaded, the PDF compression engine runs entirely client-side, allowing you to compress files with Wi-Fi switched off.',
    },
  ],
  'compress-jpg-to-50kb': [
    {
      q: 'How do I compress a JPG image to 50 KB?',
      a: 'Select or drop your JPG photo into the compressor. Weesize automatically sets the 50 KB target, scales pixel dimensions if needed, and applies balanced JPEG encoding locally on your device.',
    },
    {
      q: 'Does compressing to 50 KB remove camera EXIF and location metadata?',
      a: 'Yes. When Weesize re-encodes the JPG, sensitive metadata including GPS coordinates, camera model, and timestamp are automatically stripped.',
    },
    {
      q: 'Why do job and visa portals require 50 KB JPG files?',
      a: 'Many government and exam portals enforce a strict 50 KB upload cap to save server bandwidth. Weesize ensures your photo meets this exact limit while keeping faces clear.',
    },
    {
      q: 'Is there any watermark or sign-up needed for 50 KB compression?',
      a: 'No sign-up, no account, and no watermarks. Weesize is 100% free and open-source.',
    },
    {
      q: 'Can I compress multiple JPG photos to 50 KB in batch?',
      a: 'Yes. You can select multiple JPG images and each photo will be compressed to 50 KB quickly on your device.',
    },
  ],
  'compress-image-to-20kb': [
    {
      q: 'How do I compress an image to under 20 KB?',
      a: 'Choose or drag your image into Weesize. The tool automatically sets the target size to 20 KB, adjusts the pixel dimensions, and applies balanced compression locally in your browser.',
    },
    {
      q: 'What image formats can be compressed to 20 KB?',
      a: 'Weesize supports JPEG, PNG, WebP, and AVIF. For a 20 KB target, JPEG and WebP produce the cleanest results for photos and avatars.',
    },
    {
      q: 'Will compressing to 20 KB blur faces or text?',
      a: 'At 20 KB, pixel dimensions are reduced to fit the tight file budget. For passport headshots and avatars, faces remain clear and recognizable. Highly detailed text or fine line drawings are better suited for 50 KB or 100 KB.',
    },
    {
      q: 'Are my photos uploaded to a cloud server to shrink them?',
      a: 'No. Everything runs in your browser using canvas and WebAssembly. Your photos never leave your device.',
    },
    {
      q: 'Can I compress images to 20 KB without an internet connection?',
      a: 'Yes. Once the page is loaded, the image compressor works completely offline, with zero network requests.',
    },
  ],
  'compress-image-to-50kb': [
    {
      q: 'How can I reduce a photo to under 50 KB for an online application form?',
      a: 'Many job, exam, and government portals cap ID photos at 50 KB. Drop your photo here; Weesize optimizes dimensions and compression to bring the file under 50 KB while preserving facial clarity.',
    },
    {
      q: 'Which image format is best for a 50 KB file size limit?',
      a: 'JPEG is the most widely accepted format for portals and applications. If your source is PNG, Weesize can export as JPEG to maximize quality within 50 KB.',
    },
    {
      q: 'Does compressing to 50 KB remove camera EXIF or GPS data?',
      a: 'Yes. When Weesize re-encodes the photo, privacy-sensitive metadata such as GPS coordinates, camera model, and capture timestamps are stripped.',
    },
    {
      q: 'Can I compress multiple photos to 50 KB?',
      a: 'Yes, you can drop or select multiple images in succession. Each photo is compressed quickly on your device.',
    },
    {
      q: 'Is there any cost, sign-up, or watermark on 50 KB images?',
      a: 'None. Weesize is 100% free with no watermark, no account required, and no limits.',
    },
  ],
  'compress-image-to-100kb': [
    {
      q: 'What kind of photo actually fits in 100 KB?',
      a: 'A column photo: a headshot, a listing image, or a picture in an article. The browser starts from a 1920 px edge and searches JPEG quality. A dense screenshot or a 12-megapixel phone shot has to be scaled down before it will land near 100 KB.',
    },
    {
      q: 'Should I use the 100 KB image page for an SSC or passport photo?',
      a: 'No. SSC candidate photos are 20 to 50 KB and have the SSC preset. India Passport Seva photos may be up to 300 KB, square, on a white background, and have their own preset. This page is the column-photo ceiling.',
    },
    {
      q: 'Why would a PNG miss 100 KB when a JPEG makes it?',
      a: 'PNG does not throw detail away with a quality slider, so a photograph stays heavy until the pixel count collapses. Convert with PNG to JPG first when the destination accepts JPEG, then aim at 100 KB.',
    },
    {
      q: 'Is the photo uploaded to reach 100 KB?',
      a: 'No. Scaling and encoding happen in this browser. The original stays on disk, and the new JPEG does not keep the camera GPS block.',
    },
    {
      q: 'What if the status line stops above 100 KB?',
      a: 'That file is the smallest readable pass the tool would make. Crop tighter or accept the higher size. Do not switch to JPG to PNG hoping for fewer bytes. PNG is usually larger.',
    },
  ],
  'resize-image-to-50kb': [
    {
      q: 'How does resize-to-50 KB differ from compress-to-50 KB?',
      a: 'This page scales pixel dimensions until a JPEG can fit under 50 KB, starting from a 1920 px working edge and stepping down. It is the page for a small upload box, not a gentle pass over a print-resolution original.',
    },
    {
      q: 'Is 50 KB the right target for an SSC candidate photo?',
      a: 'SSC photos sit between 20 KB and 50 KB, so 50 KB is the top of that window, not the whole rule. Use the SSC preset page for the pixel band and the file-size band together, then come here only for the byte ceiling.',
    },
    {
      q: 'Will resizing to 50 KB ruin a passport photo?',
      a: 'A Passport Seva photo is allowed up to 300 KB and wants a square frame. Crushing it to 50 KB throws away detail the office did not ask you to throw away. Use the India passport preset instead.',
    },
    {
      q: 'Can the resized JPEG still come back over 50 KB?',
      a: 'Yes. If another step would turn the subject into blocks, the tool stops and shows the size it reached. Keep the large original so you can crop and try once. The download is not stored after you close the tab.',
    },
    {
      q: 'Does this resize upload the picture?',
      a: 'No. The browser scales and encodes on this device. Nothing is sent to a server, and the camera original on disk is left alone.',
    },
  ],
  'compress-image-to-200kb': [
    {
      q: 'When should I choose a 200 KB image compression target?',
      a: 'Use 200 KB when you need crisp, high-resolution visuals for full-width banners, portfolio galleries, or email attachments where detail matters.',
    },
    {
      q: 'How does Weesize compress images to 200 KB locally?',
      a: 'Weesize uses client-side WebAssembly and HTML5 canvas APIs to decode, scale, and re-encode the image in local browser memory without uploading a single byte.',
    },
    {
      q: 'Can I compress screenshots to 200 KB and keep text sharp?',
      a: 'Yes. At 200 KB, screenshots of interfaces and documents retain sharp typography and crisp UI elements.',
    },
    {
      q: 'What if my image is already smaller than 200 KB?',
      a: 'If your file is already under 200 KB, Weesize preserves your original file without unnecessary recompression.',
    },
    {
      q: 'Are there any file size limits or daily quotas?',
      a: 'There are no file size limits and no daily usage quotas. You can compress as many images as you need.',
    },
  ],
};

export const pdfSizeSeeds: Seed[] = PDF_SIZE_SLUGS.map((slug) => {
  const kb = PDF_KB[slug] ?? 100;
  const name = label(kb);
  const customTitle =
    slug === 'compress-pdf-to-100kb'
      ? 'Compress PDF to 100 KB – Free, No Upload | Weesize'
      : slug === 'compress-pdf-to-150kb'
        ? 'Compress PDF to 150 KB – Free & Private | Weesize'
        : slug === 'compress-pdf-to-200kb'
          ? 'Compress PDF to 200 KB – Free, No Upload | Weesize'
          : slug === 'compress-pdf-to-500kb'
            ? 'Compress PDF to 500 KB – Free, No Upload | Weesize'
            : slug === 'compress-pdf-to-1mb'
              ? 'Compress PDF to 1 MB – Free, No Upload | Weesize'
              : slug === 'compress-pdf-to-2mb'
                ? 'Compress PDF to 2 MB – Free, No Upload | Weesize'
                : `Compress PDF to ${name} – Free, No Upload | Weesize`;
  const customDesc =
    slug === 'compress-pdf-to-100kb'
      ? 'Compress PDF to 100 KB or less in seconds. Free, unlimited, and 100% private: files stay on your device with no upload. Select your file to shrink.'
      : slug === 'compress-pdf-to-150kb'
        ? 'Compress PDF to 150 KB or less in seconds. Free, unlimited, and 100% private: files stay on your device with no upload. Select your file now.'
        : slug === 'compress-pdf-to-200kb'
          ? 'Compress PDF to 200 KB for job and visa applications. Free, instant, and private: files stay on your device with no upload. Drop your PDF to start.'
        : slug === 'compress-pdf-to-500kb'
          ? 'Compress PDF to 500 KB while keeping text and diagrams crisp. Free, no limits, and 100% private with no upload. Drop your document to compress.'
          : slug === 'compress-pdf-to-1mb'
            ? 'Compress PDF to under 1 MB for easy email attachments. Free, fast, and 100% private: runs in your browser with no upload. Select your PDF now.'
            : slug === 'compress-pdf-to-2mb'
              ? 'Compress PDF to 2 MB for portal uploads and email. Free, unlimited, and 100% private: processed on your device with no upload. Drop your PDF now.'
              : `Compress PDF to ${name} or less in your browser. Free, unlimited, and 100% private: files stay on your device with no upload. Try it free now.`;
  return {
    path: slug,
    kind: 'size',
    h1: `Compress PDF to ${name}`,
    keyword: `compress pdf to ${name.toLowerCase()}`,
    title: customTitle,
    description: customDesc,
    toolId: 'compress',
    presetKb: kb,
    essay: PDF_SCENE[slug] ?? '',
    steps: [
      `Add the PDF. This page already sets the goal at ${name}.`,
      'Compress on this device. Text is not rewritten. Images shrink only while the new file is smaller.',
      `Read the size your system reports. If it is above ${name}, that is the floor for this file, not a failed upload.`,
    ],
    points: why(`the ${name} goal is applied here, and the PDF is not posted to a compressor.`),
    facts: localFacts(
      `Compress PDF to ${name}`,
      `${name} changes how hard images are squeezed. It does not delete pages or retype the words.`,
      `Skip a ${name} goal when the pages are already smaller, or when a color scan must stay sharp for an official check.`,
      `Compare the downloaded size with ${name}, then read a heading and a signature. Legibility outranks the exact number.`,
    ),
    faqs: CUSTOM_SIZE_FAQS[slug],
    related: [
      'compress-pdf',
      'compress-image',
      'pdf-to-jpg',
      'repair-pdf',
      'merge-pdf',
      ...(slug === 'compress-pdf-to-150kb' ? ['compress-pdf-to-500kb', 'compress-pdf-to-1mb'] : []),
      ...(slug === 'compress-pdf-to-500kb' ? ['compress-pdf-to-150kb', 'compress-pdf-to-1mb'] : []),
      ...(slug === 'compress-pdf-to-1mb' ? ['compress-pdf-to-150kb', 'compress-pdf-to-500kb', 'compress-pdf-to-2mb'] : []),
    ],
    neighbors: ['compress-pdf', ...neighbors(slug, PDF_SIZE_SLUGS)],
    guides: ['guides/why-is-my-pdf-so-large', 'guides/reduce-pdf-size-without-losing-quality', 'guides/is-it-safe-to-upload-pdfs'],
    intent: 'transactional',
    priority: slug === 'compress-pdf-to-100kb' || slug === 'compress-pdf-to-200kb' ? 1 : 2,
    keywords: [`compress pdf to ${name.toLowerCase()}`, `reduce pdf to ${name.toLowerCase()}`],
  };
});

const IMAGE: Record<string, { h1: string; kb?: number; mime?: Seed['presetMime']; essay: string; keyword: string }> = {
  'compress-image-to-10kb': {
    h1: 'Compress image to 10 KB',
    kb: 10,
    keyword: 'compress image to 10kb',
    essay: 'Ten kilobytes is an icon or a tiny thumbnail, not a portrait. A small JPEG of a simple logo can live there. A face, a receipt, or a screenshot of text generally cannot, and the tool stops rather than emit gray noise. Keep the original for anything a person must read.',
  },
  'compress-image-to-20kb': {
    h1: 'Compress image to 20 KB',
    kb: 20,
    keyword: 'compress image to 20kb',
    essay: 'Twenty kilobytes fits a small avatar or a simple diagram. A photo of a document loses the small type before it hits this size. The page scales the long edge, then lowers JPEG or WebP quality, and reports the size it actually reached.',
  },
  'compress-image-to-30kb': {
    h1: 'Compress image to 30 KB',
    kb: 30,
    keyword: 'compress image to 30kb',
    essay: 'Thirty kilobytes can hold a small product photo and not a full-width hero. Screenshots of code become blotchy here. If the status line stops at a higher size, use that file. Do not re-export the blotchy one as if it had met the goal.',
  },
  'compress-image-to-50kb': {
    h1: 'Compress image to 50 KB',
    kb: 50,
    keyword: 'compress image to 50kb',
    essay: 'Fifty kilobytes is a realistic JPEG for a simple photo around 800 pixels wide. Foliage, text, and faces want more. PNG screenshots miss this target until the pixel dimensions come down, because PNG does not throw detail away with a quality slider.',
  },
  'compress-image-to-100kb': {
    h1: 'Compress image to 100 KB',
    kb: 100,
    keyword: 'compress image to 100kb',
    essay: 'One hundred kilobytes is a normal budget for one column photo: a headshot on a profile, a picture in an article, a listing image. The browser starts from a 1920 pixel working edge and searches JPEG quality. An ordinary scene often lands near 100 KB once the long edge is in that range. A dense screenshot of text, foliage, or a 12-megapixel phone photo will not, until the dimensions come down. The status line is the size that was written, including when it stops above 100 KB.\n\nUse 100 KB when the form says 100 KB, or when you are publishing a photo and want it light. Do not use it for an SSC candidate photo: that window is 20 to 50 KB and has its own preset. Do not use it for an India Passport Seva photo: that file may be up to 300 KB, it is square, and it has its own preset. A signature is also the wrong job. Signatures have their own resizer.\n\nOne hundred kilobytes is JPEG or WebP territory. A PNG of a photo usually cannot hit 100 KB without becoming tiny, because PNG does not throw detail away with a quality slider. Convert with PNG to JPG first if the destination accepts JPEG. The new file does not include the camera’s GPS block. The original on disk stays until you overwrite it yourself.',
  },
  'compress-image-to-200kb': {
    h1: 'Compress image to 200 KB',
    kb: 200,
    keyword: 'compress image to 200kb',
    essay: 'Two hundred kilobytes keeps a listing photo or a slide image. Faces and printed text survive better here than at 20 KB. The new file is a fresh encode, so camera location data is not copied along. Leave pictures that are already under this size alone.',
  },
  'compress-image-to-500kb': {
    h1: 'Compress image to 500 KB',
    kb: 500,
    keyword: 'compress image to 500kb',
    essay: 'Five hundred kilobytes is a sharp web photo, not a stand-in for a camera RAW. Phone photos of several megabytes usually reach it without looking damaged. If the file is already near this size, compressing again does not add detail.',
  },
  'compress-image-to-1mb': {
    h1: 'Compress image to 1 MB',
    kb: 1024,
    keyword: 'compress image to 1mb',
    essay: 'One megabyte tames a large phone shot while keeping room to edit. It is the wrong target for an avatar. The tool resizes only when the long edge is above its working maximum, then encodes, and tells you the size it reached.',
  },
  'compress-jpg-to-20kb': {
    h1: 'Compress JPG to 20 KB',
    kb: 20,
    mime: 'image/jpeg',
    keyword: 'compress jpg to 20kb',
    essay: 'This page keeps the output as JPEG and aims at 20 KB, which forces a small pixel size. Use it for a thumbnail you will never zoom. A JPEG of a page of text will not stay sharp. If you needed PNG, use the PNG page instead.',
  },
  'compress-jpg-to-30kb': {
    h1: 'Compress JPG to 30 KB',
    kb: 30,
    mime: 'image/jpeg',
    keyword: 'compress jpg to 30kb',
    essay: 'Thirty kilobytes is a JPEG people type when an older exam bulletin, a coaching form, or a small avatar box says “around 30 KB” and means a photograph rather than a PDF. A signature can live here with the strokes still dark. A full face at passport size usually cannot, and the encoder should stop above 30 KB instead of turning ears into blocks. Keep the output as JPEG. If the form allows 50 KB or 200 KB, use that larger page. This one is for the narrow ceiling.',
  },
  'compress-jpg-to-50kb': {
    h1: 'Compress JPG to 50 KB',
    kb: 50,
    mime: 'image/jpeg',
    keyword: 'compress jpg to 50kb',
    essay: 'Compress a JPEG toward 50 KB when a listing wants a small photo. Quality steps down and the long edge shrinks until the file is under the goal or the floor is hit. Simple objects survive. Screenshots do not. Check edges before you send the result.',
  },
  'compress-jpg-to-100kb': {
    h1: 'Compress JPG to 100 KB',
    kb: 100,
    mime: 'image/jpeg',
    keyword: 'compress jpg to 100kb',
    essay: 'A 100 KB JPEG is a normal inline photo. Start from the camera JPEG so you are not compressing an image that was already crushed. If the tool reports a higher size, the picture needed those bytes. Crop tighter and try again, or send the larger file.',
  },
  'compress-jpg-to-200kb': {
    h1: 'Compress JPG to 200 KB',
    kb: 200,
    mime: 'image/jpeg',
    keyword: 'compress jpg to 200kb',
    essay: 'Two hundred kilobytes is a polite JPEG for email and for a photo at half the screen. Detail in fabric and type usually survives. Prefer this over 20 KB when the image is evidence or a face. The new JPEG does not carry the camera’s GPS block.',
  },
  'resize-image-to-20kb': {
    h1: 'Resize image to 20 KB',
    kb: 20,
    keyword: 'resize image to 20kb',
    essay: 'Resizing to 20 KB changes pixel dimensions until the encoded file can fit. It is not a magical quality slider. The picture becomes small, which is what resize should mean. Use it for an avatar slot, not for a scan of a contract.',
  },
  'resize-image-to-50kb': {
    h1: 'Resize image to 50 KB',
    kb: 50,
    keyword: 'resize image to 50kb',
    essay: 'Resize image to 50 KB means the picture gets fewer pixels until a JPEG can fit. It is not a gentle nudge on a 4000-pixel photo. The browser starts at a 1920 pixel working edge and steps the long edge down, searching quality between each pass. A simple photo can fit once that edge is well under the camera original. A busy background or fine text needs more bytes, so the tool may stop above 50 KB rather than turn the subject into blocks.\n\nFifty kilobytes is a common ceiling on small upload boxes, and it is the top of the SSC candidate photo window (20 KB to 50 KB, JPEG). If you are filling that form, the SSC preset page has the pixel band and the file-size band together. A passport photo is a different rule: India Passport Seva allows up to 300 KB and wants a square frame, so do not crush a passport photo to 50 KB only because this page exists.\n\nResize when you will not need to crop again later. Keep the large original. The download is a new file, and neither copy is stored after you close the tab. If the form allows 100 KB, use Compress image to 100 KB and keep more detail. JPG to PNG will not help: a PNG of this photo is usually larger, not smaller.',
  },
  'resize-image-to-100kb': {
    h1: 'Resize image to 100 KB',
    kb: 100,
    keyword: 'resize image to 100kb',
    essay: 'Resizing toward 100 KB suits a content image that should stay recognizable at a column width. A dense screenshot may stop above the goal because the pixels are the content. That stop is more useful than a blurry file that technically matched.',
  },
  'resize-signature-to-10kb': {
    h1: 'Resize signature to 10 KB',
    kb: 10,
    keyword: 'resize signature to 10kb',
    essay: 'Ten kilobytes is the floor on several Indian exam signature boxes, including IBPS, where the file must also stay under 20 KB. A signature JPEG under 10 KB is often an empty crop or a stroke so thin the form rejects it. This page aims at 10 KB so you can see whether the ink survives that floor. If the strokes break, move up toward 15 or 20 KB on the 20 KB page. Do not use 10 KB for a face.',
  },
  'resize-signature-to-20kb': {
    h1: 'Resize signature to 20 KB',
    kb: 20,
    keyword: 'resize signature to 20kb',
    essay: 'Resize your photographed or scanned signature to under 20 KB. Automatically crops around ink, whitens paper background, darkens pen strokes, and hits exact form specifications on-device.',
  },
  'resize-signature-to-30kb': {
    h1: 'Resize signature to 30 KB',
    kb: 30,
    keyword: 'resize signature to 30kb',
    essay: 'Thirty kilobytes is the bottom of the RRB NTPC signature window, which runs from 30 KB to 49 KB, and it is also the old upper edge some NTA exams used. A banking signature prepared for 10–20 KB is too light for NTPC. This page pushes a black-ink scan to about 30 KB without blowing it up into a photograph of the whole desk. If the notice says 49 KB is the ceiling, stop inside that band. If it says 50 KB, the 50 KB signature page has more room.',
  },
  'resize-signature-to-50kb': {
    h1: 'Resize signature to 50 KB',
    kb: 50,
    keyword: 'resize signature to 50kb',
    essay: 'Resize signature to under 50 KB for online application forms. Enhances ink contrast and cleans backgrounds with zero file uploads.',
  },
  'compress-png': {
    h1: 'Compress PNG',
    mime: 'image/png',
    keyword: 'compress png',
    essay: 'PNG gets smaller in a browser mainly by resizing, because it has no JPEG-style quality slider. Flat colors, screenshots, and logos are what PNG is for. Photographs usually belong in JPEG or WebP if you need them small. Transparency can stay in PNG; a JPEG would put a solid background behind a logo, so do not switch formats by accident.',
  },
  'reduce-photo-size': {
    h1: 'Reduce photo size',
    keyword: 'reduce photo size',
    essay: 'Phone photos are large because they are large in pixels and lightly compressed. This page scales the long edge and writes a new JPEG unless you picked another format. The original on disk stays until you overwrite it yourself. Location data is not copied into the download. A photo that is already a few hundred kilobytes may not shrink, and it should not be damaged to pretend.',
  },
};

export const imageSizeSeeds: Seed[] = IMAGE_SIZE_SLUGS.map((slug) => {
  const copy = IMAGE[slug];
  if (!copy) throw new Error(slug);
  const customTitle =
    slug === 'compress-image-to-20kb'
      ? 'Resize Image to 20 KB – Exact File Size | Weesize'
      : slug === 'compress-jpg-to-50kb'
        ? 'JPG Size 50 KB – Compress Photo to 50 KB | Weesize'
        : slug === 'compress-image-to-50kb'
          ? 'Compress Image to 50 KB – Free, No Upload | Weesize'
          : slug === 'compress-image-to-100kb'
            ? 'Compress Image to 100 KB – Free, No Upload | Weesize'
            : slug === 'compress-image-to-200kb'
              ? 'Compress Image to 200 KB – Free, No Upload | Weesize'
              : undefined;
  const customDesc =
    slug === 'compress-image-to-20kb'
      ? 'Compress and resize photos to under 20 KB for online application forms. 100% private, free, and processed entirely on your device with no upload.'
      : slug === 'compress-jpg-to-50kb'
        ? 'Reduce JPG photo size to 50 KB or less for government and job portal uploads. Free, instant, and 100% private: processed on your device.'
        : slug === 'compress-image-to-50kb'
          ? 'Resize photos to under 50 KB for online applications and forms. JPG, PNG, WebP. Free, instant, processed on your device.'
          : slug === 'compress-image-to-100kb'
            ? 'Compress images to under 100 KB with sharp clarity. Free, unlimited, and 100% private: runs in your browser with no upload.'
            : slug === 'compress-image-to-200kb'
              ? 'Reduce image size to 200 KB for websites and email attachments. Free, high quality, and 100% private with no upload.'
              : `${copy.h1} in the browser. No upload. You get the size the picture can actually reach on this device.`;
  return {
    path: slug,
    kind: 'size',
    h1: copy.h1,
    keyword: copy.keyword,
    title: customTitle,
    description: customDesc,
    toolId: 'compress-images',
    ...(copy.kb !== undefined ? { presetKb: copy.kb } : {}),
    ...(copy.mime ? { presetMime: copy.mime } : {}),
    essay: copy.essay,
    steps: [
      'Drop the picture. The format and size goal on this page are already chosen.',
      'The browser encodes a new file. The original on disk is not overwritten.',
      'Read the status line for the size you got, then look at the subject before you send it.',
    ],
    points: why('the pixels never go to an image host.'),
    facts: localFacts(
      copy.h1,
      `${copy.h1} writes a new file. JPEG and WebP can lose detail on purpose. PNG gets smaller by having fewer pixels.`,
      `Skip ${copy.h1} when you still need the camera original for print or for an edit you have not done.`,
      `Open the ${copy.h1} download beside the original. Ringing edges mean you should use a larger target.`,
    ),
    faqs: CUSTOM_SIZE_FAQS[slug],
    related: [
      'compress-image',
      'jpg-to-pdf',
      'compress-pdf',
      'png-to-jpg',
      'jpg-to-webp',
      ...(slug === 'compress-image-to-100kb' ? ['resize-image-to-50kb', 'presets/ssc-photo', 'presets/india-passport-photo', 'jpg-to-png'] : []),
      ...(slug === 'resize-image-to-50kb' ? ['compress-image-to-100kb', 'presets/ssc-photo', 'presets/india-passport-photo', 'jpg-to-png'] : []),
    ],
    neighbors: ['compress-image', ...neighbors(slug, IMAGE_SIZE_SLUGS)],
    guides: ['guides/best-image-format-for-the-web', 'guides/shrink-photos-for-applications', 'guides/compress-images-for-email'],
    intent: 'transactional',
    priority: slug.includes('100kb') || slug.includes('50kb') || slug.includes('20kb') || slug.includes('200kb') ? 1 : 2,
    keywords: [copy.keyword],
  };
});
