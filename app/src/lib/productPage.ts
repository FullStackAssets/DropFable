import type { ManufactureResult } from "../types";
import { appealFor } from "./appeal";
import type { ProductDocument, ProductTrend } from "./productTypes";

function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function trendBlock(trend: ProductTrend, sun: string): string {
  const volume = trend.traffic ? ` Google estimates about ${esc(trend.traffic)} searches.` : "";
  const when = trend.pubDate ? ` Listed ${esc(trend.pubDate)}.` : "";
  return `<section class="signal">
    <p class="kicker" style="color:${sun}">What people are searching</p>
    <h2>Google US daily trends: ${esc(trend.topicTitle)}</h2>
    <p>${esc(trend.whyTrending)}</p>
    <p>${esc(trend.buyerSignal)}</p>
    <p class="fine">${volume}${when} This is attention right now, not a promise the product will sell.</p>
  </section>`;
}

function body(doc: ProductDocument): string {
  const parts: string[] = [];
  parts.push(`<section class="brief"><p class="kicker">Who this is for</p><ul>
    <li><strong>Audience.</strong> ${esc(doc.brief.audience)}</li>
    <li><strong>Situation.</strong> ${esc(doc.brief.situation)}</li>
    <li><strong>Constraint.</strong> ${esc(doc.brief.constraint)}</li>
    <li><strong>Outcome.</strong> ${esc(doc.brief.outcome)}</li>
    <li><strong>Materials.</strong> ${esc(doc.brief.materials.join(", "))}</li>
    <li><strong>Boundary.</strong> ${esc(doc.brief.boundary)}</li>
  </ul></section>`);

  for (const day of doc.planner?.days ?? []) {
    const wash = day.day % 2 === 0 ? "sun" : "accent";
    parts.push(`<article class="card" id="day-${day.day}">
      <div class="badge ${wash}">${day.day}</div>
      <div>
        <h2>Day ${day.day}: ${esc(day.theme)}</h2>
        <p><strong>Action.</strong> ${esc(day.action)}</p>
        <p><strong>You finish.</strong> ${esc(day.artifact)}</p>
        <p class="fine">${esc(day.evidence)}</p>
      </div>
    </article>`);
  }
  for (const review of doc.planner?.reviews ?? []) {
    parts.push(`<article class="card review"><div><h2>Weekly review ${review.week}</h2><p>${esc(review.prompt)}</p></div></article>`);
  }
  if (doc.planner?.closing) parts.push(`<section class="close"><h2>Closing</h2><p>${esc(doc.planner.closing)}</p></section>`);

  for (const list of doc.checklist?.lists ?? []) {
    parts.push(`<article class="card"><div><h2>${esc(list.title)}</h2><p class="fine">${esc(list.when)}</p><ul>${list.tasks.map((task) => `<li>${esc(task)}</li>`).join("")}</ul></div></article>`);
  }
  for (const chapter of doc.guide?.chapters ?? []) {
    parts.push(`<article class="card"><div><h2>${esc(chapter.title)}</h2><p>${esc(chapter.body)}</p><p><strong>Example.</strong> ${esc(chapter.example)}</p><p><strong>Next.</strong> ${esc(chapter.nextAction)}</p></div></article>`);
  }
  for (const [index, item] of (doc.templates?.items ?? []).entries()) {
    parts.push(`<article class="card"><div class="badge accent">${index + 1}</div><div><h2>${esc(item.title)}</h2><p class="fine">${esc(item.purpose)}</p><pre>${esc(item.copy)}</pre><p>${esc(item.customize)}</p></div></article>`);
  }
  for (const group of doc.swipe?.groups ?? []) {
    parts.push(`<article class="card"><div><h2>${esc(group.name)}</h2><p>${esc(group.why)}</p><ol>${group.hooks.map((hook) => `<li>${esc(hook)}</li>`).join("")}</ol></div></article>`);
  }
  for (const group of doc.prompts?.groups ?? []) {
    parts.push(`<article class="card"><div><h2>${esc(group.name)}</h2>${group.items.map((item) => `<h3>${esc(item.title)}</h3><pre>${esc(item.prompt)}</pre><p class="fine">${esc(item.useWhen)}</p>`).join("")}</div></article>`);
  }
  return parts.join("\n");
}

export function renderProductHtml(item: ManufactureResult): string {
  const doc = item.document;
  const look = doc?.appeal ?? appealFor(item.originalNiche || item.productTitle || "This download");
  const title = item.productTitle || "DropKit product";
  const signal = doc?.trend && doc.trend.source !== "starter" ? trendBlock(doc.trend, look.sun) : "";
  const interior = doc
    ? `${signal}${body(doc)}`
    : `<pre class="plain">${esc(item.productContent || "")}</pre>`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <style>
    :root { color-scheme: light; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Georgia, "Iowan Old Style", Palatino, serif; background: ${look.paper}; color: ${look.ink}; }
    .hero { background: linear-gradient(135deg, ${look.accent}, ${look.sun}); color: white; padding: 3.5rem 1.5rem 2.5rem; }
    .wrap { max-width: 760px; margin: 0 auto; }
    .palette { letter-spacing: 0.14em; text-transform: uppercase; font-family: "Avenir Next", "Segoe UI", sans-serif; font-size: 0.75rem; font-weight: 700; }
    h1 { font-size: clamp(2rem, 5vw, 3.4rem); line-height: 1.05; margin: 0.6rem 0; }
    .hook { font-size: 1.25rem; max-width: 36rem; }
    .quote { background: rgba(255,255,255,0.18); border-left: 6px solid white; padding: 0.8rem 1rem; margin-top: 1.4rem; font-size: 1.15rem; }
    main { max-width: 760px; margin: -1.5rem auto 3rem; padding: 0 1rem 2rem; }
    .card, .brief, .close, .signal { background: white; border-radius: 1.25rem; padding: 1.25rem 1.25rem 1.1rem; margin: 0.9rem 0; box-shadow: 0 10px 30px rgba(20, 20, 20, 0.06); }
    .card { display: flex; gap: 1rem; }
    .badge { flex: 0 0 auto; width: 2.6rem; height: 2.6rem; border-radius: 999px; display: grid; place-items: center; color: white; font-family: "Avenir Next", "Segoe UI", sans-serif; font-weight: 800; }
    .badge.accent { background: ${look.accent}; }
    .badge.sun { background: ${look.sun}; }
    .kicker { font-family: "Avenir Next", "Segoe UI", sans-serif; text-transform: uppercase; letter-spacing: 0.12em; font-size: 0.72rem; color: ${look.accent}; margin: 0 0 0.4rem; }
    h2 { font-size: 1.35rem; margin: 0 0 0.45rem; }
    h3 { margin: 1rem 0 0.3rem; }
    p, li { line-height: 1.55; }
    .fine { color: ${look.ink}; opacity: 0.75; font-size: 0.95rem; }
    .signal { background: ${look.mist}; border: 2px solid ${look.sun}; }
    pre { white-space: pre-wrap; font-family: "Iowan Old Style", Georgia, serif; font-size: 1rem; }
    .footer { text-align: center; font-family: "Avenir Next", "Segoe UI", sans-serif; font-size: 0.8rem; opacity: 0.7; padding-bottom: 2rem; }
  </style>
</head>
<body>
  <header class="hero">
    <div class="wrap">
      <p class="palette">${esc(look.name)}</p>
      <h1>${esc(title)}</h1>
      <p class="hook">${esc(look.coverLine)}</p>
      <p>${esc(look.buyerHook)}</p>
      <p class="quote">${esc(look.pullQuote)}</p>
    </div>
  </header>
  <main>
    <p>${esc(doc?.intro || item.originalNiche || "")}</p>
    ${interior}
  </main>
  <p class="footer">Manufactured by DropKit Digital Factory</p>
</body>
</html>`;
}
