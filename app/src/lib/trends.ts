import type { ProductTrend } from "./productTypes";

export interface GoogleTopic {
  title: string;
  traffic?: string;
  pubDate?: string;
}

const PUBLIC_TRENDS_URL = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent("https://trends.google.com/trending/rss?geo=US")}`;

function titleCase(value: string): string {
  return value
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function queryTokens(query: string): string[] {
  return query.toLowerCase().split(/[^a-z0-9]+/).filter((token) => token.length > 3);
}

export function parseGoogleTrendsRss(xml: string, limit = 12): GoogleTopic[] {
  const items: GoogleTopic[] = [];
  const itemRe = /<item>([\s\S]*?)<\/item>/g;
  let match: RegExpExecArray | null;
  while ((match = itemRe.exec(xml)) && items.length < limit) {
    const body = match[1];
    const title = decodeXml(body.match(/<title>([\s\S]*?)<\/title>/)?.[1] || "").trim();
    const traffic = decodeXml(body.match(/<ht:approx_traffic>([\s\S]*?)<\/ht:approx_traffic>/)?.[1] || "").trim();
    const pubDate = decodeXml(body.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1] || "").trim();
    if (title) items.push({ title, traffic: traffic || undefined, pubDate: pubDate || undefined });
  }
  return items;
}

function decodeXml(value: string): string {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, "\"")
    .replace(/&#39;/g, "'");
}

function momentum(topic: GoogleTopic): string {
  return topic.traffic ? `About ${topic.traffic} Google searches` : "On Google US daily trends";
}

function whyLive(topic: GoogleTopic, query: string, unrelated: boolean): string {
  const when = topic.pubDate ? ` as of ${topic.pubDate}` : "";
  const volume = topic.traffic
    ? ` Google estimates about ${topic.traffic} searches.`
    : " Google lists it on the US daily trends feed.";
  const focus = unrelated && query.trim()
    ? ` The live feed did not mention "${query.trim()}". This is still a current search you can turn into a practical download.`
    : "";
  return `"${topic.title}" is on Google's US daily trends${when}.${volume}${focus}`;
}

export function insightsFromGoogleTopics(topics: GoogleTopic[], query: string): ProductTrend[] {
  const tokens = queryTokens(query);
  const matched = tokens.length
    ? topics.filter((topic) => tokens.some((token) => topic.title.toLowerCase().includes(token)))
    : [];
  const chosen = (matched.length ? matched : topics).slice(0, 5);
  const unrelated = tokens.length > 0 && matched.length === 0;
  return chosen.map((topic) => ({
    niche: `People searching for ${titleCase(topic.title)}`,
    exampleConcept: `${titleCase(topic.title)} Field Checklist`,
    whyTrending: whyLive(topic, query, unrelated),
    buyerSignal: `Someone searching "${topic.title}" wants a next step they can finish today. Sell a short sequence, and label anything you did not verify.`,
    momentum: momentum(topic),
    source: "google" as const,
    topicTitle: topic.title,
    traffic: topic.traffic,
    pubDate: topic.pubDate,
  }));
}

export function trendResearchPrompt(topics: GoogleTopic[], query: string): string {
  const lines = topics.map((topic, index) => {
    const traffic = topic.traffic ? ` | about ${topic.traffic} searches` : "";
    const when = topic.pubDate ? ` | ${topic.pubDate}` : "";
    return `${index + 1}. ${topic.title}${traffic}${when}`;
  }).join("\n");
  return `These topics are on Google's US daily search trends right now:
${lines}

Seller focus: "${query || "digital products people can follow this week"}".

Return JSON with an "insights" array of up to 5 objects. Each object must use these keys:
- topicTitle: copy one title from the list exactly
- niche: a specific buyer for a practical download connected to that search
- exampleConcept: one concrete product name, such as a checklist, planner, or guide
- whyTrending: one or two sentences that include the topic title and say people are searching it now
- buyerSignal: what that searcher would pay to finish this week

Rules:
- Do not invent search counts, dates, or ranks. Mention a count only if it appears beside that title above.
- Do not promise future popularity, sales, or income.
- Do not give medical treatment, legal advice, or financial advice.
- If a topic is news, a person, weather, or a rumor, say so and keep the product to a practical follow-along with a boundary against unverified claims.
- Prefer topics that match the seller focus. If none match, use the searches a download could honestly serve and say the focus was not on the live feed.`;
}

export function acceptAiInsights(raw: unknown, topics: GoogleTopic[]): ProductTrend[] {
  const record = raw && typeof raw === "object" ? raw as Record<string, unknown> : {};
  const list = Array.isArray(raw) ? raw : Array.isArray(record.insights) ? record.insights : [];
  const byTitle = new Map(topics.map((topic) => [topic.title.toLowerCase(), topic]));
  const accepted: ProductTrend[] = [];
  for (const item of list) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const cited = String(row.topicTitle || "").trim();
    const topic = byTitle.get(cited.toLowerCase());
    const niche = String(row.niche || "").trim();
    const exampleConcept = String(row.exampleConcept || "").trim();
    const whyTrending = String(row.whyTrending || "").trim();
    const buyerSignal = String(row.buyerSignal || "").trim();
    if (!topic || !niche || !exampleConcept || !whyTrending || !buyerSignal) continue;
    if (!whyTrending.toLowerCase().includes(topic.title.toLowerCase())) continue;
    accepted.push({
      niche,
      exampleConcept,
      whyTrending,
      buyerSignal,
      momentum: momentum(topic),
      source: "google-ai",
      topicTitle: topic.title,
      traffic: topic.traffic,
      pubDate: topic.pubDate,
    });
    if (accepted.length === 5) break;
  }
  return accepted;
}

export function asTrendInsight(raw: unknown): ProductTrend | null {
  if (!raw || typeof raw !== "object") return null;
  const item = raw as Record<string, unknown>;
  const source = item.source === "google" || item.source === "google-ai" || item.source === "starter" ? item.source : null;
  const topicTitle = String(item.topicTitle || "").trim();
  const niche = String(item.niche || "").trim();
  const exampleConcept = String(item.exampleConcept || "").trim();
  const whyTrending = String(item.whyTrending || "").trim();
  const buyerSignal = String(item.buyerSignal || "").trim();
  const momentumText = String(item.momentum || "").trim();
  if (!source || !topicTitle || !niche || !exampleConcept || !whyTrending || !buyerSignal || !momentumText) return null;
  return {
    niche,
    exampleConcept,
    whyTrending,
    buyerSignal,
    momentum: momentumText,
    source,
    topicTitle,
    traffic: item.traffic ? String(item.traffic) : undefined,
    pubDate: item.pubDate ? String(item.pubDate) : undefined,
  };
}

export function trendForNiche(niche: string, trend: ProductTrend | null | undefined): ProductTrend | null {
  if (!trend || trend.source === "starter") return null;
  const hay = niche.trim().toLowerCase();
  if (!hay) return null;
  if (hay === trend.niche.trim().toLowerCase()) return trend;
  if (hay.includes(trend.topicTitle.trim().toLowerCase())) return trend;
  return null;
}

export async function fetchPublicGoogleTopics(fetcher: typeof fetch = fetch): Promise<GoogleTopic[]> {
  const response = await fetcher(PUBLIC_TRENDS_URL);
  if (!response.ok) throw new Error(`Trend feed returned HTTP ${response.status}`);
  const data = await response.json();
  const items = Array.isArray(data?.items) ? data.items : [];
  const topics = items
    .map((item: { title?: string; pubDate?: string }) => ({
      title: String(item?.title || "").trim(),
      pubDate: String(item?.pubDate || "").trim() || undefined,
    }))
    .filter((topic: GoogleTopic) => topic.title)
    .slice(0, 12);
  if (!topics.length) throw new Error("No live Google topics.");
  return topics;
}
