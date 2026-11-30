import { jsPDF } from "jspdf";
import type { ManufactureResult, ProductAppeal } from "../types";
import { appealFor } from "./appeal";
import { renderProductHtml } from "./productPage";

const FOOTER_DEFAULT = "Manufactured by DropKit Digital Factory";

function slug(s: string): string {
  return (s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function triggerDownload(content: string, mime: string, filename: string): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportProductTxt(
  item: ManufactureResult,
  opts: { productTypeName: string; niche: string; angle: string }
): void {
  const fileContent = `=== DIGITAL PRODUCT ===
TITLE: ${item.productTitle}
TYPE: ${opts.productTypeName}
AUDIENCE: ${item.originalNiche || opts.niche}
${opts.angle ? `ANGLE: ${opts.angle}` : ""}
========================

${item.productContent}

========================
© ${FOOTER_DEFAULT}.`;
  triggerDownload(fileContent, "text/plain;charset=utf-8", `${slug(item.productTitle) || "dropkit-product"}.txt`);
}

export function exportProductHtml(item: ManufactureResult): void {
  const safeTitle = item.productTitle || "dropkit-product";
  triggerDownload(renderProductHtml(item), "text/html;charset=utf-8", `${slug(safeTitle) || "dropkit-product"}.html`);
}

function rgb(hex: string): [number, number, number] {
  const value = hex.replace("#", "");
  return [parseInt(value.slice(0, 2), 16), parseInt(value.slice(2, 4), 16), parseInt(value.slice(4, 6), 16)];
}

function lookFor(item: ManufactureResult): ProductAppeal {
  return item.document?.appeal ?? appealFor(item.originalNiche || item.productTitle || "This download");
}

function pdfFooter(doc: jsPDF, watermarkText: string): void {
  doc.setFontSize(10);
  doc.setTextColor(150);
  const footerText = watermarkText.trim() ? `Manufactured by DropKit • ${watermarkText}` : FOOTER_DEFAULT;
  doc.text(footerText, 105, 285, { align: "center" });
  doc.setTextColor(0);
  doc.setFontSize(11);
}

function renderStructuredContent(doc: jsPDF, content: string, watermarkText: string, accent: [number, number, number], ink: [number, number, number]): void {
  const lines = (content || "").split(/\r?\n/);
  let y = 20;
  const ensurePage = () => {
    if (y > 275) {
      doc.addPage();
      pdfFooter(doc, watermarkText);
      y = 20;
    }
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (/^#{1,3}\s+/.test(line)) {
      const heading = line.replace(/^#{1,3}\s+/, "");
      y += 4;
      ensurePage();
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.setTextColor(accent[0], accent[1], accent[2]);
      const headingLines = doc.splitTextToSize(heading, 180);
      for (const h of headingLines) {
        ensurePage();
        doc.text(h, 15, y);
        y += 7;
      }
      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      doc.setTextColor(ink[0], ink[1], ink[2]);
      y += 2;
      continue;
    }
    if (!line.trim()) {
      y += 4;
      continue;
    }
    const wrapped = doc.splitTextToSize(line, 180);
    for (const w of wrapped) {
      ensurePage();
      doc.text(w, 15, y);
      y += 6;
    }
  }
}

function paintCover(doc: jsPDF, item: ManufactureResult, audience: string, watermarkText: string): void {
  const look = lookFor(item);
  const [pr, pg, pb] = rgb(look.paper);
  const [ar, ag, ab] = rgb(look.accent);
  const [sr, sg, sb] = rgb(look.sun);
  const [ir, ig, ib] = rgb(look.ink);
  doc.setFillColor(pr, pg, pb);
  doc.rect(0, 0, 210, 297, "F");
  doc.setFillColor(ar, ag, ab);
  doc.rect(0, 0, 210, 42, "F");
  doc.setFillColor(sr, sg, sb);
  doc.rect(168, 10, 28, 22, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text(look.name.toUpperCase(), 16, 18);
  doc.setTextColor(ir, ig, ib);
  doc.setFontSize(26);
  const titleLines = doc.splitTextToSize(item.productTitle || "", 170);
  doc.text(titleLines, 16, 64);
  let y = 72 + titleLines.length * 10;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(14);
  const cover = doc.splitTextToSize(look.coverLine, 170);
  doc.text(cover, 16, y);
  y += cover.length * 7 + 6;
  doc.setFontSize(12);
  const hook = doc.splitTextToSize(look.buyerHook, 170);
  doc.text(hook, 16, y);
  y += hook.length * 6 + 10;
  doc.setFillColor(sr, sg, sb);
  const quote = doc.splitTextToSize(look.pullQuote, 156);
  const quoteHeight = 16 + quote.length * 6;
  doc.roundedRect(16, y, 178, quoteHeight, 3, 3, "F");
  doc.setTextColor(255, 255, 255);
  doc.text(quote, 24, y + 10);
  y += quoteHeight + 12;
  doc.setTextColor(ir, ig, ib);
  doc.setFontSize(11);
  doc.text(`For ${audience}`, 16, y);
  const trend = item.document?.trend;
  if (trend && trend.source !== "starter") {
    y += 10;
    doc.setFillColor(...rgb(look.mist));
    const signal = doc.splitTextToSize(`Google US daily trends: ${trend.topicTitle}. ${trend.momentum}. Attention now, not a sales promise.`, 160);
    doc.roundedRect(16, y, 178, 12 + signal.length * 6, 3, 3, "F");
    doc.text(signal, 22, y + 8);
    y += 18 + signal.length * 6;
  }
  if (item.coverImage && y < 210) {
    try {
      doc.addImage(item.coverImage, "PNG", 25, y + 4, 160, 70);
    } catch (e) {
      console.error("PDF cover image skipped:", e);
    }
  }
  pdfFooter(doc, watermarkText);
}

function renderProductPdf(doc: jsPDF, item: ManufactureResult, audience: string, watermarkText: string): void {
  paintCover(doc, item, audience, watermarkText);
  doc.addPage();
  const [ir, ig, ib] = rgb(lookFor(item).ink);
  doc.setTextColor(ir, ig, ib);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  pdfFooter(doc, watermarkText);
  const look = lookFor(item);
  renderStructuredContent(doc, item.productContent || "", watermarkText, rgb(look.accent), rgb(look.ink));
}

export function buildProductPdf(item: ManufactureResult, watermarkText: string): jsPDF {
  const doc = new jsPDF();
  renderProductPdf(doc, item, item.originalNiche || "General", watermarkText);
  return doc;
}

export function exportProductPdf(
  item: ManufactureResult,
  opts: { watermarkText: string; niche: string }
): void {
  const doc = new jsPDF();
  renderProductPdf(doc, item, item.originalNiche || opts.niche || "General", opts.watermarkText);
  doc.save(`${slug(item.productTitle) || "dropkit-product"}.pdf`);
}

export function exportBatchPdf(items: ManufactureResult[], opts: { watermarkText: string }): void {
  const doc = new jsPDF();
  items.forEach((item, idx) => {
    if (idx > 0) doc.addPage();
    renderProductPdf(doc, item, item.originalNiche || item.productTitle || "General", opts.watermarkText);
  });
  doc.save("dropkit-batch-archive.pdf");
}

export function exportMetadataCsv(items: ManufactureResult[]): void {
  const headers = ["Title", "Niche", "Price", "Gumroad Blurb", "Etsy Eligible"];
  const rows = items.map((item) => [
    `"${(item.productTitle || "").replace(/"/g, '""')}"`,
    `"${item.originalNiche || ""}"`,
    `"${item.priceRecommendationValue || ""}"`,
    `"${(item.gumroadBlurb || "").replace(/"/g, '""')}"`,
    item.etsyEligible === false ? "no" : "yes",
  ]);
  const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const link = document.createElement("a");
  link.href = encodeURI(csvContent);
  link.download = "dropkit_metadata.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
