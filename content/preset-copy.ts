import type { Faq } from '../src/seo/document';

export interface PresetCopy {
  description: string;
  essay: string;
  steps: [string, string, string];
  points: [string, string, string];
  facts: [string, string, string, string, string];
  faqs?: Faq[];
  keywords: string[];
}

const kb = (label: string, detail: string): [string, string, string] => [
  `Open the picture or scan you will send for ${label}.`,
  detail,
  'Download the new file and read its size in your file manager before you paste it into the form.',
];

export const PRESET_COPY: Record<string, PresetCopy> = {
  'ibps-po-photo': {
    description: 'IBPS PO photo: JPEG, 20–50 KB, preferred 200×230 px. Resize in the browser. No upload.',
    keywords: ['ibps po photo size', 'ibps po photo 20 to 50 kb', 'crp po photograph 200x230'],
    essay: `IBPS PO applicants hit a tight photograph gate on the CRP PO/MT form. Annexure III of the 30 June 2026 notification asks for a recent colour passport-style picture, described as 4.5 cm × 3.5 cm, with 200×230 pixels marked as the preferred size. The JPEG must sit between 20 KB and 50 KB. The background should be light, preferably white, and the face should be easy to recognise: no cap, no dark glasses, no harsh shadow.

That scanned file is not the only picture. The same registration also captures a live photo from a webcam or phone. Keep the scanned portrait looking like you will look on the exam day, because the hall staff compare the two.

Weesize only resizes the file you already have. It does not take the live capture, and it does not send the portrait anywhere. If 50 KB would turn the eyes into a blur, keep the larger readable file and fix the crop instead of crushing it.`,
    steps: kb('the IBPS PO photograph', 'Set a JPEG near 200×230 pixels and a ceiling of 50 KB, with 20 KB as the floor.'),
    points: [
      'The hard limit in the PO notice is 20–50 KB, not a vague “passport photo”.',
      'Preferred pixels are 200×230. A huge studio file will be rejected before the exam fee step.',
      'The live webcam picture is a second capture. Do not try to upload this resized file in that slot.',
    ],
    facts: [
      'The IBPS PO photograph stays in this browser tab. The CRP form is the only place that later receives the file you choose to upload.',
      'Annexure III wants a colour JPEG from 20 KB to 50 KB, preferred size 200 by 230 pixels, on a light background.',
      'This PO photo preset is the wrong place for the left-thumb impression or the handwritten declaration. Those are separate scans with their own ceilings.',
      'After download, confirm the file is still between 20 KB and 50 KB and that both eyes are visible without red-eye.',
      'Once this page has loaded, the PO resize still runs if you switch the laptop to airplane mode.',
    ],
  },
  'ibps-po-signature': {
    description: 'IBPS PO signature: black ink, 10–20 KB, preferred 140×60 px. Resize without upload.',
    keywords: ['ibps po signature size', 'ibps po signature 10 to 20 kb', 'ibps signature 140x60'],
    essay: `The IBPS PO signature fails more often for ink than for megabytes. Annexure III tells you to sign on white paper with a black pen, then scan a JPEG that prefers 140×60 pixels and weighs 10 KB to 20 KB. Capital letters are rejected. The stroke on this file has to match the call letter and the attendance sheet later, so do not invent a new flourish for the upload.

Photograph the signature in even light, crop away the empty desk, and darken the ink only enough that the line stays continuous. A 4 KB speck will be refused for being under the floor. A 80 KB phone photo will be refused for being over the ceiling.

Twenty kilobytes is enough for a short signature if the crop is tight. Weesize does that crop and the size pass on this device.`,
    steps: kb('the IBPS PO signature', 'Crop to the ink, aim at 140×60 pixels, and keep the JPEG between 10 KB and 20 KB.'),
    points: [
      'Black ink on white paper is the instruction, not a blue ballpoint on a lined notebook.',
      '10 KB is a floor. An almost-blank crop can miss it even when the pixels look right.',
      'Block capitals are a reason for the form to stop, even at 15 KB.',
    ],
    facts: [
      'Signing for IBPS PO happens on paper you already have. This page never posts that scan to a resizing service.',
      'The PO signature window is 10 KB to 20 KB in JPEG, with 140×60 pixels listed as the preferred frame.',
      'Do not feed the PO photograph, the thumb scan, or the declaration into this signature control. Each upload has its own range.',
      'Open the download and check that the stroke is one running signature, not a typed name, and that the file is still under 20 KB.',
      'The PO signature resizer keeps working after the page is open, including on a train with no signal.',
    ],
  },
  'ibps-clerk-photo': {
    description: 'IBPS Clerk photo for CRP-CSA: JPEG 20–50 KB, preferred 200×230 px. No upload to Weesize.',
    keywords: ['ibps clerk photo size', 'ibps csa photo 20kb 50kb', 'crp clerk photograph'],
    essay: `IBPS Clerk is now the Customer Service Associate recruitment, CRP-CSA. The photograph rule in Annexure IV matches the familiar banking-exam window, and it is worth treating as its own form because the rest of the uploads do not. You need a recent colour passport-style picture, 4.5 cm × 3.5 cm, preferred pixels 200×230, JPEG from 20 KB to 50 KB, light background, face clearly visible.

Clerical registration also asks for a live capture, a left-thumb impression around 240×240 pixels at 20–50 KB, and a handwritten declaration that is larger than the portrait. Shrinking the portrait until it looks like the thumb file is a common way to get a blurry face and a rejected application.

Use this page for the portrait only. The thumb and the declaration stay out of the 50 KB photo target.`,
    steps: kb('the IBPS Clerk photograph', 'Export a colour JPEG around 200×230 pixels and keep it inside 20–50 KB.'),
    points: [
      'Clerk and PO share this portrait range. They do not share one application, so resize a fresh copy for CSA.',
      'The thumb impression is its own 20–50 KB square. It is not a second copy of the face.',
      'A live photo is captured during Clerk registration in addition to this scanned file.',
    ],
    facts: [
      'The Clerk portrait is resized locally. Weesize has no IBPS login and no place to store a candidate photo.',
      'CRP-CSA Annexure IV asks for a JPEG photograph between 20 KB and 50 KB, preferred dimensions 200×230 pixels.',
      'Stop if you are holding the declaration page or the thumb impression. Those Clerk scans are not this 50 KB portrait.',
      'Check the saved Clerk photo is colour, under 50 KB, and still shows the eyes without a shadow from a cap.',
      'You can finish the Clerk resize offline after the page has loaded.',
    ],
  },
  'ibps-clerk-signature': {
    description: 'IBPS Clerk signature: 10–20 KB JPEG, preferred 140×60 px, not in capitals. No upload.',
    keywords: ['ibps clerk signature size', 'ibps csa signature 10kb', 'clerk signature 140x60'],
    essay: `The Clerk signature on CRP-CSA is a small JPEG with a strict ceiling. Annexure IV wants black ink on white paper, a preferred frame of 140×60 pixels, and a file from 10 KB to 20 KB. The notice repeats that capital letters are not a signature. If the attendance sheet later does not match this image, the candidature can be cancelled, so sign the way you will sign in the hall.

The handwritten declaration is a different image, usually quoted around 50–100 KB, with a prescribed sentence. People who paste the declaration into the signature box create a file that is both too tall and too heavy.

Crop until the ink nearly fills 140×60, then compress toward the middle of the 10–20 KB band so a second save does not drop you under the floor.`,
    steps: kb('the IBPS Clerk signature', 'Keep black ink, a 140×60 crop, and a JPEG that lands between 10 KB and 20 KB.'),
    points: [
      'Clerk signature files over 20 KB are stopped by the form even when the ink looks perfect.',
      'Files under 10 KB are also stopped. Leave a little margin above the floor.',
      'The declaration scan is not a signature. Give it a larger target on the image compressor.',
    ],
    facts: [
      'The Clerk signature scan is edited in local memory. Nothing is posted while you crop the ink.',
      'CRP-CSA lists the signature as JPEG, 10 KB to 20 KB, preferred 140×60 pixels, black pen on white paper.',
      'This is the wrong tool for the Clerk declaration paragraph and for the thumb impression.',
      'Read the downloaded kilobytes and look for a running signature rather than block letters.',
      'Airplane mode does not stop the Clerk signature resize after the page is already open.',
    ],
  },
  'rrb-ntpc-photo': {
    description: 'RRB NTPC photo is a live capture, not a KB upload. Signature rules are linked. No upload here.',
    keywords: ['rrb ntpc photo size', 'rrb ntpc live photo', 'ntpc application photograph'],
    essay: `RRB NTPC does not ask you to upload a photograph file. Paragraph 14.4 of CEN 06/2026 says the application captures a live picture from a webcam or the phone’s front camera. A photo of a printed photo, or a file you prepared last month, is grounds for rejection.

Stand against a plain white background. The head should occupy at least half the frame. Eyes open, no cap, no mask, no glasses. Wear something that is not white, preferably a plain dark colour, so the shoulders separate from the background. Elbows and the area below the chest should stay out of the frame.

There is no 20 KB or 50 KB portrait target in that paragraph, and this page will not invent one. The file NTPC does want you to prepare in advance is the signature: JPG, 30 KB to 49 KB. Use the signature preset for that. Use a camera only when the form asks you to capture the live picture.`,
    steps: [
      'Read the live-photo rules before you open the railway form. Do not resize an old portrait for this slot.',
      'When the form asks, capture the picture against white, with the head at least half the frame.',
      'Prepare the signature file separately. That one has a real kilobyte range.',
    ],
    points: [
      'NTPC graduate recruitment captures the face live. A pre-saved JPEG is the wrong artefact.',
      'White background and dark clothing are about contrast, not a studio bill.',
      'The 30–49 KB rule belongs to the signature, not to this live picture.',
    ],
    facts: [
      'This NTPC photo page does not upload a portrait, because the railway form does not accept one in that slot.',
      'Paragraph 14.4 requires a live capture: plain white background, head at least 50% of the frame, eyes open, no glasses or mask.',
      'Do not compress a passport scan down to a made-up NTPC photo size. The notice gives no such size.',
      'If you need a file tonight, open the NTPC signature preset and aim between 30 KB and 49 KB.',
      'The explanation on this page is static. Turning Wi-Fi off does not change the live-capture rule.',
    ],
  },
  'rrb-ntpc-signature': {
    description: 'RRB NTPC signature: JPG, 30–49 KB, at least 140×60 px. Resize without upload.',
    keywords: ['rrb ntpc signature size', 'rrb ntpc signature 30 to 49 kb', 'ntpc signature 140x60'],
    essay: `The NTPC signature is the upload people actually resize. Paragraph 14.5.1 of CEN 06/2026 asks for a JPG or JPEG of your own signature, black ink on white paper, in running handwriting. Block capitals and disjointed printed letters are called out as unacceptable.

The file must weigh between 30 KB and 49 KB. That floor is higher than IBPS. A 15 KB banking-exam signature will be too small here, and a 60 KB scan will be too large. Dimensions are a minimum of 140 pixels wide by 60 pixels tall, scanned at 100 DPI or more. The form’s box is 35 mm by 20 mm, and the ink should sit in the centre of that box.

Sign once, crop tightly, and check both edges of the range. Weesize runs that pass in the browser so the railway portal is the first server that sees the image.`,
    steps: kb('the RRB NTPC signature', 'Keep the JPEG inside 30–49 KB, at least 140×60 pixels, black ink centred in the box.'),
    points: [
      '30 KB is a floor. NTPC will refuse the lighter signatures that other exams accept.',
      '49 KB is a ceiling, not “about 50”. Leave a kilobyte of room.',
      'Running handwriting only. A name written in capital letters fails the content rule.',
    ],
    facts: [
      'The NTPC signature file is resized on this device. The railway site is not contacted by this page.',
      'CEN 06/2026 wants JPG between 30 KB and 49 KB, minimum 140×60 pixels, at least 100 DPI, inside a 35×20 mm box.',
      'There is no NTPC photograph file to pair with this signature. The face is captured live inside the form.',
      'Confirm the download is at least 30 KB and no more than 49 KB, and that the whole stroke is inside the frame.',
      'After the page loads, the NTPC signature resize does not need a network connection.',
    ],
  },
  'cuet-ug-photo': {
    description: 'CUET UG photo: colour JPEG, 10–200 KB, about 80% face, white background. No upload.',
    keywords: ['cuet ug photo size', 'cuet photo 10kb to 200kb', 'nta cuet photograph'],
    essay: `CUET (UG) 2026 asks for two pictures and publishes a size for only one of them. The information bulletin says you upload a recent colour passport-size photograph, about 80% face including the ears, no mask, white background, as a JPG or JPEG between 10 KB and 200 KB. It also says you capture a live photograph in the form. The bulletin does not give a pixel width or height for the scanned file, so this preset does not pretend that 200×230 is an NTA rule. That pixel pair belongs to IBPS.

Two hundred kilobytes is a generous ceiling next to a banking exam. A clear face at a modest pixel size lands inside it without looking painted. If your camera JPEG is several megabytes, reduce it toward the upper part of the window so ears and the white background survive.

The disability certificate, when you need one, is a PDF from 50 KB to 300 KB. Do not run that PDF through this photo control.`,
    steps: kb('the CUET UG photograph', 'Export a colour JPEG of the passport-style portrait between 10 KB and 200 KB.'),
    points: [
      'The 2026 bulletin’s scanned photo range is 10–200 KB. Older 4–30 KB signature charts are not this photo.',
      'Eighty percent face, ears visible, white background, no mask. Pixels are not specified.',
      'The live capture is taken inside the NTA form. This resized file does not replace it.',
    ],
    facts: [
      'CUET photo resizing happens in the tab you already opened. NTA’s servers are not involved until you upload on their site.',
      'The 2026 bulletin limits the scanned colour photograph to JPG between 10 KB and 200 KB, with about 80% of the face showing.',
      'Do not use the CUET photo control on the UDID certificate. That file is a PDF with a 50–300 KB range.',
      'Check that ears are in the frame, the background is white, and the saved JPEG is not above 200 KB.',
      'The CUET photo page keeps working offline once it has loaded.',
    ],
  },
  'cuet-ug-signature': {
    description: 'CUET UG signature: JPEG, 10–50 KB, clearly legible. The 2026 bulletin dropped 4–30 KB. No upload.',
    keywords: ['cuet ug signature size', 'cuet signature 10kb to 50kb', 'nta cuet signature kb'],
    essay: `CUET signature advice on the web is often a year out of date. The CUET (UG) 2026 information bulletin says the signature file should be JPG or JPEG, clearly legible, between 10 KB and 50 KB. It does not repeat the 4 KB to 30 KB line that older NTA bulletins used for JEE and NEET, and it does not publish a pixel size.

Aim for the middle of the new window, roughly 20–40 KB, so the strokes stay dark and a re-save does not fall under 10 KB. Sign on white paper, crop out the table, and avoid a signature so thin that JPEG compression breaks the line into dots.

If you are also applying to JEE, make a second file. The JEE signature preset on this site still follows that exam’s own 4–30 KB note. One JPEG cannot honestly satisfy both ceilings when you are near the edge.`,
    steps: kb('the CUET UG signature', 'Keep a legible JPEG between 10 KB and 50 KB. Do not chase a 30 KB maximum from an older year.'),
    points: [
      '2026 CUET signature files may be up to 50 KB. A 35 KB file is inside the bulletin.',
      'Under 10 KB is below the new floor, even if an old guide called 4 KB acceptable.',
      'No pixel size is printed. Legibility beats a guessed 140×60 crop.',
    ],
    facts: [
      'The CUET signature never leaves this browser while you resize it.',
      'The 2026 bulletin sets the signature at 10 KB to 50 KB in JPG or JPEG and asks that it stay clearly legible.',
      'A JEE signature prepared for 4–30 KB can miss the CUET floor or waste the extra room. Check the exam you are actually filing.',
      'Zoom the download. If the stroke breaks into grey dots, use a slightly larger file still under 50 KB.',
      'Wi-Fi can be off for the CUET signature resize after the page has loaded.',
    ],
  },
  'oci-card-photo': {
    description: 'OCI card photo: square JPEG, 200–900 px, max 200 KB, light background (not white). No upload.',
    keywords: ['oci photo size', 'oci card photograph 200 kb', 'oci photo 51x51 mm'],
    essay: `An OCI card photograph is not the Passport Seva photograph, even though both are square. The Ministry of External Affairs FAQ says the upload is square, not less than 51×51 mm, with the face covering about 80% of the frame. The background is a plain light colour and the FAQ specifically says it is not white. No border. Width and height must be equal, from 200×200 pixels up to 900×900. The JPEG, and the signature that travels with it, may be at most 200 KB.

Passport Seva’s white background and its 20–300 KB, 350–1000 pixel window will not satisfy that sentence. If you already made a passport file, shoot or crop again onto a light grey or cream ground and stay at or under 200 KB.

The face should be centred, front view, head and shoulders, full face in the middle. Weesize crops and limits the file on this device. It does not whiten a background into a shade the FAQ forbids.`,
    steps: kb('the OCI photograph', 'Make a square JPEG from 200 to 900 pixels on a side, at or under 200 KB, on a light background that is not white.'),
    points: [
      'Not white. The MEA line is a plain light colour without a border.',
      '200 KB is a maximum for the OCI JPEG. Bigger passport files need another pass.',
      'The square must actually be square: 200×200 minimum, 900×900 maximum.',
    ],
    facts: [
      'The OCI portrait is cropped in this tab. The mission portal is not contacted from here.',
      'MEA asks for a square JPEG, 51 mm or more, 200–900 pixels each side, face about 80%, light background that is not white, maximum 200 KB.',
      'The Passport Seva white-background preset is a different document. Using it unchanged is how OCI uploads get sent back.',
      'Check the saved file is square, under 200 KB, and that the ground behind you is light rather than pure white.',
      'The OCI photo resize still runs with the network disconnected after load.',
    ],
  },
  'oci-card-signature': {
    description: 'OCI card signature: JPEG up to 200 KB, about 1:3, from 200×67 to 900×300 px. No upload.',
    keywords: ['oci signature size', 'oci signature 200x67', 'oci card signature kb'],
    essay: `The OCI signature is a wide, short JPEG. The MEA FAQ groups it with the photograph: JPEG or JPG, maximum 200 KB. Missions then publish the shape. The Embassy of India guidance used here says the height-to-width aspect is 1:3, with a minimum of 200×67 pixels and a maximum of 900×300 pixels. A square crop, or the 140×60 banking-exam crop, will not match that ratio.

Sign in dark ink, leave a plain margin, and centre the stroke. Because 200 KB is a ceiling and not a target, a clean crop often needs only a light compress. Do not drive it down to 20 KB. Thin lines break, and the FAQ gives you the room to keep them intact.

Minors who cannot sign follow the mission’s thumb-impression note instead. This preset is the signature image, not that exception.`,
    steps: kb('the OCI signature', 'Crop near a 1:3 ratio, between 200×67 and 900×300 pixels, JPEG at or under 200 KB.'),
    points: [
      'The pixel window is wide: 200×67 minimum, 900×300 maximum.',
      '200 KB is the ceiling published with the photograph. There is no 20 KB target.',
      'A square passport crop is the wrong shape for this signature.',
    ],
    facts: [
      'The OCI signature image stays on this device while you change its pixels and weight.',
      'Missions specify about 200×67 to 900×300 pixels at a 1:3 ratio. MEA caps the JPEG at 200 KB.',
      'Do not reuse an IBPS 140×60 signature here. The aspect ratio is part of the OCI check.',
      'Confirm both the ratio and that the file is still at or under 200 KB before you upload on the OCI portal.',
      'Offline use works for this signature page after it has loaded.',
    ],
  },
  'uae-visa-photo': {
    description: 'UAE visa photo: recent, white or light background, about 35–45 mm, face 70–80%. No upload.',
    keywords: ['uae visa photo size', 'dubai visa photograph', 'icp visa photo requirements'],
    essay: `UAE visa photos are described in more than one ICP document, and they do not all print the same millimetres. The personal-photo brochure on the smart-services site follows ICAO language: the picture should be no more than six months old, about 35–40 mm wide, with the face filling roughly 70–80% of the frame, on a plain light background. Eyes open, no sunglasses, no second person, no heavy shadow.

The services guide, for some identity services, asks for a recent white-background photo around 4.5×3.5 cm and a width of 35–40 mm. A visitor entry permit in that same guide is described as a recent white-background photo “measuring 4/6”, without defining a JPEG ceiling. Airline sites that say 43×55 mm are not ICP.

This preset follows the brochure’s 35 mm width and a 45 mm portrait height, white or plain light ground, face 70–80%. It does not invent a 100 KB cap. Export a clear JPEG and ask the airline, hotel, or typing centre that will file the visa if their upload box prints a smaller limit.`,
    steps: kb('a UAE visa photograph', 'Crop a recent colour JPEG near 35×45 mm with the face at about 70–80% and a plain light or white ground.'),
    points: [
      'ICP’s brochure is about the face and the width, not a kilobyte slogan.',
      'Six months is the age limit in that brochure. An old passport scan is a weak substitute.',
      'If the company filing the visa prints a file-size box, follow that box. It is not in the brochure.',
    ],
    facts: [
      'The UAE crop runs locally. This page does not send the portrait to ICP or to a photo studio.',
      'The ICP brochure asks for a recent photo about 35–40 mm wide, face near 70–80%, plain light background, eyes open.',
      'A 43×55 mm chart from an airline is not the ICP brochure. Check who is actually uploading the file.',
      'Look at the download: one person, no red-eye, no hat, background plain, face large in the frame.',
      'The resize keeps working offline after this page has loaded.',
    ],
  },
  'germany-schengen-visa-photo': {
    description: 'Germany Schengen visa photo: 35×45 mm, face 32–36 mm, white background. No upload.',
    keywords: ['germany visa photo size', 'german schengen visa photo 35x45', 'auswärtiges amt biometric photo'],
    essay: `A German Schengen visa photo is a biometric print, and the missions are picky about the face more than about a file-size slogan. The London mission’s visa FAQ, published by the Federal Foreign Office, says the photo is 35×45 mm on photo-quality paper, full face, eyes open, neutral expression. The face should be 70–80% of the photo, which they convert to a height of 32–36 mm. Background white or off-white. Glasses only if the frames do not cover the eyes. No hat, unless a religious covering leaves the whole face visible and casts no shadow. The London page also says the picture should be no older than three months. Other German missions say six. A photocopy of a licence is refused.

Where a mission accepts a digital JPEG, treat sharpness as the requirement. The Tokyo mission has asked for about 600 dpi. This preset does not add a kilobyte maximum the FAQ does not print. The generic Schengen page on this site allows a wider file and a grey background. For a German appointment, follow the white ground and the 32–36 mm face.`,
    steps: kb('the German visa photograph', 'Crop to 35×45 mm, keep the face about 32–36 mm high, and use a white or off-white background.'),
    points: [
      '35×45 mm is the print. The face height inside it is 32–36 mm.',
      'White or off-white, not a busy grey office wall.',
      'Three months is the London mission’s age limit. Read the mission that booked your appointment.',
    ],
    facts: [
      'The German visa crop is done in your browser. The mission does not receive the file from Weesize.',
      'Federal Foreign Office mission pages specify 35×45 mm, face 32–36 mm, white or off-white, neutral expression.',
      'The generic Schengen preset allows a larger digital file and a grey ground. Use this page when the appointment is with a German mission.',
      'Measure the face against the 32–36 mm band and throw away a print that shows teeth or a tilted head.',
      'You can prepare the JPEG offline after the page loads. Printing still needs a printer.',
    ],
  },
  'australia-visa-photo': {
    description: 'Australia visa photo: JPEG 70 KB–3.5 MB, preferred 1200×1600, light grey. Processed on your device.',
    keywords: ['australia visa photo size', 'immiaccount photo 1200x1600', 'home affairs facial image kb'],
    essay: `Australian visa applications that ask for a facial image in ImmiAccount follow the photograph rules Home Affairs publishes for online uploads. That page says the digital file is a JPEG between 70 KB and 3.5 MB, with 1200×1600 pixels as the preferred resolution. The ground is neutral or light grey, not a pure white cut-out from a phone app. The picture should be no more than six months old, in colour, unedited, eyes open, mouth closed, full face. A scan of a printed photo, or a photo of a photo, is not accepted.

Paper forms, when a form still wants a print, ask for 35–40 mm by 45–50 mm, with the face from chin to crown between 32 mm and 36 mm. That print range is close to an Australian passport photo and is not the same rule as the 70 KB floor. Passport files on this site can be larger than 3.5 MB and are the wrong upload if ImmiAccount rejects them for weight.

Seventy kilobytes is a floor. Do not run the portrait through a 20 KB exam preset. You will land under the minimum and lose the detail Home Affairs asked you not to retouch.`,
    steps: kb('the Australian visa facial image', 'Export a JPEG between 70 KB and 3.5 MB, preferably near 1200×1600, on a light grey ground.'),
    points: [
      '70 KB to 3.5 MB is the online window. Under 70 KB is too small.',
      '1200×1600 is the preferred resolution, not a kilobyte.',
      'Do not erase the background, moles, or red-eye after the fact. The page says unedited.',
    ],
    facts: [
      'The Australian visa JPEG is produced on this device. ImmiAccount is not called from this page.',
      'Home Affairs lists JPEG from 70 KB to 3.5 MB, preferred 1200×1600 pixels, neutral or light grey background, taken within six months.',
      'The Australian passport preset allows a larger file and a white or light grey ground. Check which document you are filing.',
      'Reject the download if it is under 70 KB, over 3.5 MB, or obviously cut out onto white.',
      'The resize itself works offline after the page has loaded.',
    ],
  },
};
