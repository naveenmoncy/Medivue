/**
 * Builds the appointment request PDFs in the visitor's browser. Nothing is uploaded or stored: the file is
 * assembled in memory and handed to the browser as a download when the visitor asks for it.
 *
 * Text is set in the PDF's built-in Helvetica (no font files to load or license). Values that Helvetica
 * cannot show, such as names in non-Latin scripts, are drawn by the browser and placed as images.
 */
import { siteConfig } from "@/config/site";
import { bookingCopy } from "@/data/booking";
import { brandMessaging } from "@/data/brand";
import type { AppointmentRequestPayload, AppointmentRequestResult } from "@/lib/booking/request";

type Rgb = readonly [number, number, number];
type FontKey = "F1" | "F2";

const hex = (value: string): Rgb => [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16) / 255) as unknown as Rgb;

// The official palette (src/app/globals.css), with the derived tints the website uses.
const color = {
  blue: hex("#0E5285"),
  green: hex("#94C000"),
  smoke: hex("#F3F6F3"),
  text: hex("#242424"),
  muted: hex("#6F6F6F"),
  border: hex("#DDE7EE"),
  blueSoft: hex("#EBF1F5"),
  greenSoft: hex("#E8F1C7"),
  white: hex("#FFFFFF"),
};

const page = { width: 595.28, height: 841.89, margin: 48, footer: 804 };
const contentWidth = page.width - page.margin * 2;

/* ---------- Helvetica metrics (Adobe AFM widths, 1/1000 em) ---------- */

// prettier-ignore
const helvetica = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
// prettier-ignore
const helveticaBold = [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];

// Unicode characters that WinAnsiEncoding places in 0x80–0x9F, with their regular and bold widths.
const winAnsiExtras: Record<string, [number, number, number]> = {
  "€": [0x80, 556, 556], "‚": [0x82, 222, 278], "„": [0x84, 333, 500], "…": [0x85, 1000, 1000],
  "‘": [0x91, 222, 278], "’": [0x92, 222, 278], "“": [0x93, 333, 500], "”": [0x94, 333, 500],
  "•": [0x95, 350, 350], "–": [0x96, 556, 556], "—": [0x97, 1000, 1000], "™": [0x99, 1000, 1000],
  "Š": [0x8a, 667, 667], "š": [0x9a, 500, 556], "Œ": [0x8c, 1000, 1000], "œ": [0x9c, 944, 944],
  "Ž": [0x8e, 611, 611], "ž": [0x9e, 500, 500], "Ÿ": [0x9f, 667, 667],
};

function charWidth(char: string, font: FontKey) {
  const table = font === "F2" ? helveticaBold : helvetica;
  const code = char.charCodeAt(0);
  if (code >= 32 && code <= 126) return table[code - 32];
  const extra = winAnsiExtras[char];
  if (extra) return font === "F2" ? extra[2] : extra[1];
  if (code === 0xa0) return 278;
  // Accented Latin-1 letters take their base letter's width.
  const base = char.normalize("NFD").charCodeAt(0);
  if (base >= 32 && base <= 126) return table[base - 32];
  return 556;
}

/** The text as WinAnsi bytes (one char per byte), or null when Helvetica cannot show it. */
function toWinAnsi(text: string): string | null {
  let out = "";
  for (const char of text.normalize("NFC")) {
    const code = char.codePointAt(0) ?? 0;
    if ((code >= 32 && code <= 126) || (code >= 0xa0 && code <= 0xff)) out += char;
    else if (winAnsiExtras[char]) out += String.fromCharCode(winAnsiExtras[char][0]);
    else return null;
  }
  return out;
}

const textWidth = (text: string, font: FontKey, size: number, spacing = 0) =>
  [...text].reduce((sum, char) => sum + charWidth(char, font), 0) * (size / 1000) + spacing * text.length;

/** Greedy word wrap; words longer than a line (long numbers, URLs) are broken by character. */
function wrapLines(text: string, maxWidth: number, measure: (value: string) => number) {
  const lines: string[] = [];
  for (const paragraph of text.split(/\r?\n/)) {
    let line = "";
    for (const word of paragraph.split(/\s+/).filter(Boolean)) {
      const candidate = line ? `${line} ${word}` : word;
      if (measure(candidate) <= maxWidth) {
        line = candidate;
        continue;
      }
      if (line) lines.push(line);
      line = "";
      let chunk = "";
      for (const char of word) {
        if (measure(chunk + char) > maxWidth && chunk) {
          lines.push(chunk);
          chunk = "";
        }
        chunk += char;
      }
      line = chunk;
    }
    lines.push(line);
  }
  return lines;
}

/* ---------- A minimal PDF 1.4 writer ---------- */

interface PdfImage {
  name: string;
  bytes: Uint8Array;
  width: number;
  height: number;
}

const num = (value: number) => (Math.round(value * 100) / 100).toString();
const escapePdf = (value: string) => value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
const rgb = ([r, g, b]: Rgb) => `${num(r)} ${num(g)} ${num(b)}`;

class PdfPage {
  ops: string[] = [];

  /** Layout uses top-down coordinates; PDF's origin is bottom-left. */
  private y(top: number) {
    return page.height - top;
  }

  rect(x: number, top: number, w: number, h: number, fill: Rgb) {
    this.ops.push(`${rgb(fill)} rg ${num(x)} ${num(this.y(top + h))} ${num(w)} ${num(h)} re f`);
  }

  roundRect(x: number, top: number, w: number, h: number, r: number, { fill, stroke, lineWidth = 0.8 }: { fill?: Rgb; stroke?: Rgb; lineWidth?: number }) {
    const k = r * 0.5523;
    const [x0, x1, y0, y1] = [x, x + w, this.y(top + h), this.y(top)];
    const path = [
      `${num(x0 + r)} ${num(y0)} m`,
      `${num(x1 - r)} ${num(y0)} l`,
      `${num(x1 - r + k)} ${num(y0)} ${num(x1)} ${num(y0 + r - k)} ${num(x1)} ${num(y0 + r)} c`,
      `${num(x1)} ${num(y1 - r)} l`,
      `${num(x1)} ${num(y1 - r + k)} ${num(x1 - r + k)} ${num(y1)} ${num(x1 - r)} ${num(y1)} c`,
      `${num(x0 + r)} ${num(y1)} l`,
      `${num(x0 + r - k)} ${num(y1)} ${num(x0)} ${num(y1 - r + k)} ${num(x0)} ${num(y1 - r)} c`,
      `${num(x0)} ${num(y0 + r)} l`,
      `${num(x0)} ${num(y0 + r - k)} ${num(x0 + r - k)} ${num(y0)} ${num(x0 + r)} ${num(y0)} c h`,
    ].join(" ");
    const paint = fill && stroke ? "B" : fill ? "f" : "S";
    this.ops.push(`q ${fill ? `${rgb(fill)} rg` : ""} ${stroke ? `${rgb(stroke)} RG ${num(lineWidth)} w` : ""} ${path} ${paint} Q`);
  }

  line(x1: number, top1: number, x2: number, top2: number, stroke: Rgb, lineWidth = 0.8, dash?: number[]) {
    const dashOp = dash ? `[${dash.map(num).join(" ")}] 0 d` : "";
    this.ops.push(`q ${rgb(stroke)} RG ${num(lineWidth)} w ${dashOp} ${num(x1)} ${num(this.y(top1))} m ${num(x2)} ${num(this.y(top2))} l S Q`);
  }

  /** The short slanted bar from the Medivue logo's diagonal. */
  slant(x: number, top: number, w: number, h: number, fill: Rgb) {
    const skew = h * 0.32;
    this.ops.push(
      `${rgb(fill)} rg ${num(x + skew)} ${num(this.y(top))} m ${num(x + w + skew)} ${num(this.y(top))} l ${num(x + w)} ${num(this.y(top + h))} l ${num(x)} ${num(this.y(top + h))} l h f`,
    );
  }

  text(value: string, x: number, baseline: number, font: FontKey, size: number, fill: Rgb, spacing = 0) {
    const encoded = toWinAnsi(value) ?? value.replace(/[^\x20-\x7e]/g, "?");
    this.ops.push(`BT /${font} ${num(size)} Tf ${num(spacing)} Tc ${rgb(fill)} rg ${num(x)} ${num(this.y(baseline))} Td (${escapePdf(encoded)}) Tj ET`);
  }

  image(name: string, x: number, top: number, w: number, h: number) {
    this.ops.push(`q ${num(w)} 0 0 ${num(h)} ${num(x)} ${num(this.y(top + h))} cm /${name} Do Q`);
  }
}

class PdfDocument {
  pages: PdfPage[] = [];
  images: PdfImage[] = [];

  addPage() {
    const next = new PdfPage();
    this.pages.push(next);
    return next;
  }

  addImage(bytes: Uint8Array, width: number, height: number) {
    const name = `Im${this.images.length + 1}`;
    this.images.push({ name, bytes, width, height });
    return name;
  }

  build(title: string): Blob {
    const chunks: Uint8Array[] = [];
    const offsets: number[] = [];
    let length = 0;
    const push = (part: string | Uint8Array) => {
      const bytes = typeof part === "string" ? Uint8Array.from(part, (char) => char.charCodeAt(0) & 0xff) : part;
      chunks.push(bytes);
      length += bytes.length;
    };
    const object = (id: number, body: string, stream?: Uint8Array) => {
      offsets[id] = length;
      push(`${id} 0 obj\n${body}\n`);
      if (stream) {
        push("stream\n");
        push(stream);
        push("\nendstream\n");
      }
      push("endobj\n");
    };

    const imageBase = 5;
    const pageBase = imageBase + this.images.length;
    const infoId = pageBase + this.pages.length * 2;
    const kids = this.pages.map((_, index) => `${pageBase + index * 2} 0 R`).join(" ");
    const xObjects = this.images.map((image, index) => `/${image.name} ${imageBase + index} 0 R`).join(" ");

    push("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n");
    object(1, "<< /Type /Catalog /Pages 2 0 R >>");
    object(2, `<< /Type /Pages /Kids [${kids}] /Count ${this.pages.length} >>`);
    object(3, "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
    object(4, "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
    this.images.forEach((image, index) => {
      object(
        imageBase + index,
        `<< /Type /XObject /Subtype /Image /Width ${image.width} /Height ${image.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${image.bytes.length} >>`,
        image.bytes,
      );
    });
    this.pages.forEach((current, index) => {
      const pageId = pageBase + index * 2;
      const content = Uint8Array.from(current.ops.join("\n"), (char) => char.charCodeAt(0) & 0xff);
      object(
        pageId,
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${num(page.width)} ${num(page.height)}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >>${xObjects ? ` /XObject << ${xObjects} >>` : ""} >> /Contents ${pageId + 1} 0 R >>`,
      );
      object(pageId + 1, `<< /Length ${content.length} >>`, content);
    });
    const now = new Date();
    const stamp = `D:${now.getUTCFullYear()}${[now.getUTCMonth() + 1, now.getUTCDate(), now.getUTCHours(), now.getUTCMinutes(), now.getUTCSeconds()].map((part) => String(part).padStart(2, "0")).join("")}Z`;
    object(infoId, `<< /Title (${escapePdf(toWinAnsi(title) ?? "Medivue")}) /Author (${escapePdf(siteConfig.company)}) /Creator (Medivue website) /CreationDate (${stamp}) >>`);

    const xrefAt = length;
    push(`xref\n0 ${infoId + 1}\n0000000000 65535 f \n`);
    for (let id = 1; id <= infoId; id++) push(`${String(offsets[id]).padStart(10, "0")} 00000 n \n`);
    push(`trailer\n<< /Size ${infoId + 1} /Root 1 0 R /Info ${infoId} 0 R >>\nstartxref\n${xrefAt}\n%%EOF\n`);
    return new Blob(chunks as BlobPart[], { type: "application/pdf" });
  }
}

/* ---------- Browser-drawn pieces: the logo and text Helvetica cannot show ---------- */

async function canvasJpeg(canvas: HTMLCanvasElement) {
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.92));
  if (!blob) throw new Error("Could not prepare an image for the PDF.");
  return new Uint8Array(await blob.arrayBuffer());
}

async function loadLogo(doc: PdfDocument) {
  try {
    const image = new Image();
    image.src = "/images/medivue-logo.png";
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext("2d");
    if (!context) return null;
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0);
    return { name: doc.addImage(await canvasJpeg(canvas), canvas.width, canvas.height), ratio: canvas.height / canvas.width };
  } catch {
    return null; // The PDF still carries the Medivue name in its heading and footer.
  }
}

const imageScale = 4; // about 290 dpi when printed

/** Draws wrapped text with the browser's fonts, which cover scripts the PDF's Helvetica does not. */
async function textImage(doc: PdfDocument, value: string, size: number, maxWidth: number, lineHeight: number) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) return null;
  const font = `${size * imageScale}px Arial, Helvetica, "Noto Sans", sans-serif`;
  context.font = font;
  const lines = wrapLines(value, maxWidth * imageScale, (text) => context.measureText(text).width);
  canvas.width = Math.ceil(maxWidth * imageScale);
  canvas.height = Math.ceil(lines.length * lineHeight * imageScale);
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.font = font;
  context.fillStyle = "#242424";
  context.textBaseline = "alphabetic";
  lines.forEach((text, index) => context.fillText(text, 0, (index * lineHeight + size * 0.98) * imageScale));
  return { name: doc.addImage(await canvasJpeg(canvas), canvas.width, canvas.height), height: lines.length * lineHeight };
}

/* ---------- Shared layout ---------- */

const footerText = `${siteConfig.managedBy}`;

function drawHeader(current: PdfPage, logo: { name: string; ratio: number } | null, title: string, subtitle: string) {
  const { margin } = page;
  const logoWidth = 82;
  if (logo) current.image(logo.name, margin, 38, logoWidth, logoWidth * logo.ratio);
  else current.text("MEDIVUE", margin, 72, "F2", 22, color.blue, 1.5);

  const tagline = brandMessaging.tagline.toUpperCase();
  const taglineWidth = textWidth(tagline, "F2", 7, 1.1);
  current.text(tagline, page.width - margin - taglineWidth, 70, "F2", 7, color.blue, 1.1);
  const company = siteConfig.name; // the brand; the legal company name is in the footer
  current.text(company, page.width - margin - textWidth(company, "F1", 8.5), 84, "F1", 8.5, color.muted);

  current.slant(margin, 112, 22, 5, color.green);
  current.line(margin + 30, 114.5, page.width - margin, 114.5, color.blue, 1.1);

  current.text(title, margin, 148, "F2", 21, color.blue);
  const lines = wrapLines(subtitle, contentWidth, (value) => textWidth(value, "F1", 10.5));
  lines.forEach((text, index) => current.text(text, margin, 168 + index * 15, "F1", 10.5, color.muted));
  return 168 + lines.length * 15 + 8;
}

function drawFooters(doc: PdfDocument) {
  doc.pages.forEach((current, index) => {
    current.line(page.margin, page.footer - 14, page.width - page.margin, page.footer - 14, color.border, 0.8);
    current.text(footerText, page.margin, page.footer, "F1", 7.5, color.muted);
    const label = `Page ${index + 1} of ${doc.pages.length}`;
    current.text(label, page.width - page.margin - textWidth(label, "F1", 7.5), page.footer, "F1", 7.5, color.muted);
  });
}

/** A notice box with the green edge used on the website. Returns the space it took. */
function drawNotice(current: PdfPage, top: number, bold: string, regular: string) {
  const inner = contentWidth - 34;
  const boldLines = wrapLines(bold, inner, (value) => textWidth(value, "F2", 10.5));
  const regularLines = regular ? wrapLines(regular, inner, (value) => textWidth(value, "F1", 10)) : [];
  const height = 22 + boldLines.length * 14.5 + regularLines.length * 14 + (regularLines.length ? 2 : 0);
  current.roundRect(page.margin, top, contentWidth, height, 8, { fill: color.greenSoft });
  current.rect(page.margin, top, 4, height, color.green);
  let baseline = top + 20;
  for (const text of boldLines) {
    current.text(text, page.margin + 18, baseline, "F2", 10.5, color.blue);
    baseline += 14.5;
  }
  baseline += 2;
  for (const text of regularLines) {
    current.text(text, page.margin + 18, baseline, "F1", 10, color.text);
    baseline += 14;
  }
  return height;
}

function fieldLabel(current: PdfPage, top: number, label: string, hint?: string) {
  current.text(label, page.margin, top + 10, "F2", 10.5, color.text);
  if (hint) current.text(hint, page.margin + textWidth(label, "F2", 10.5) + 8, top + 10, "F1", 8.5, color.muted);
  return 18;
}

function writingBox(current: PdfPage, top: number, height: number, ruled = 0) {
  current.roundRect(page.margin, top, contentWidth, height, 7, { stroke: color.border, lineWidth: 1 });
  for (let index = 1; index <= ruled; index++) {
    const lineTop = top + (height / (ruled + 1)) * index;
    current.line(page.margin + 12, lineTop, page.width - page.margin - 12, lineTop, color.border, 0.6, [2, 2]);
  }
}

function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.rel = "noopener";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

/* ---------- The two documents ---------- */

export async function createBlankBookingForm(): Promise<Blob> {
  const doc = new PdfDocument();
  const logo = await loadLogo(doc);
  const current = doc.addPage();
  let top = drawHeader(
    current,
    logo,
    "Appointment Request Form",
    "Please complete this form in clear handwriting and share it with the Medivue team, or keep it beside you when you call. The team will contact you to discuss your appointment.",
  );

  top += 10;
  top += fieldLabel(current, top, "Patient's Name");
  writingBox(current, top, 34);
  top += 50;

  top += fieldLabel(current, top, "Phone Number", "Please include the country code");
  writingBox(current, top, 34);
  top += 50;

  // The space that service and clinic choices once took now gives room to write.
  top += fieldLabel(current, top, "Additional Information", "Optional. How can we assist you? Please do not include detailed medical history.");
  const notesHeight = 300;
  writingBox(current, top, notesHeight, 10);
  top += notesHeight + 18;

  drawNotice(current, top, "Appointment request only", bookingCopy.blankFormNotice);

  drawFooters(doc);
  return doc.build("Medivue Appointment Request Form");
}

const formatSubmittedAt = (date: Date) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(date);

export async function createRequestSummary(payload: AppointmentRequestPayload, result: AppointmentRequestResult): Promise<Blob> {
  const doc = new PdfDocument();
  const logo = await loadLogo(doc);
  let current = doc.addPage();
  let top = drawHeader(
    current,
    logo,
    "Appointment Request Summary",
    "A copy of the details you entered on the Medivue website, for your reference.",
  );

  top += 4;
  top += drawNotice(current, top, bookingCopy.notConfirmedNotice, "Our team will contact you to discuss the next steps.") + 10;
  if (result.status === "preview") {
    for (const text of wrapLines(bookingCopy.previewNotice, contentWidth, (value) => textWidth(value, "F1", 9))) {
      current.text(text, page.margin, top + 9, "F1", 9, color.muted);
      top += 13;
    }
    top += 8;
  }

  // Only what the visitor entered and when. No service, clinic, appointment time or reference number.
  const rows: [string, string][] = [
    ["Patient's Name", payload.patientName],
    ["Phone Number", payload.phone],
    ["Additional Information", payload.notes ?? "Not provided"],
    [result.status === "preview" ? "Date prepared" : "Date submitted", formatSubmittedAt(result.submittedAt)],
  ];

  const labelWidth = 150;
  const valueX = page.margin + labelWidth;
  const valueWidth = contentWidth - labelWidth;
  const size = 11;
  const lineHeight = 15.5;

  current.line(page.margin, top, page.width - page.margin, top, color.border, 0.8);
  for (const [label, value] of rows) {
    const encodable = toWinAnsi(value) !== null;
    const lines = encodable ? wrapLines(value, valueWidth, (text) => textWidth(text, "F1", size)) : [];
    const image = encodable ? null : await textImage(doc, value, size, valueWidth, lineHeight);
    const blockHeight = (image ? image.height : lines.length * lineHeight) + 20;

    if (top + blockHeight > page.footer - 30) {
      current = doc.addPage();
      top = page.margin;
      current.line(page.margin, top, page.width - page.margin, top, color.border, 0.8);
    }

    current.text(label.toUpperCase(), page.margin, top + 22, "F2", 7.5, color.muted, 0.7);
    if (image) current.image(image.name, valueX, top + 10, valueWidth, image.height);
    else lines.forEach((text, index) => current.text(text, valueX, top + 22 + index * lineHeight, "F1", size, color.text));
    top += blockHeight;
    current.line(page.margin, top, page.width - page.margin, top, color.border, 0.8);
  }

  drawFooters(doc);
  return doc.build("Medivue Appointment Request Summary");
}

export async function downloadBlankBookingForm() {
  saveBlob(await createBlankBookingForm(), "Medivue-Appointment-Request-Form.pdf");
}

export async function downloadRequestSummary(payload: AppointmentRequestPayload, result: AppointmentRequestResult) {
  saveBlob(await createRequestSummary(payload, result), "Medivue-Appointment-Request-Summary.pdf");
}
