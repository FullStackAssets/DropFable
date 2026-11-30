import assert from "node:assert/strict";
import { detectLocalFormat, localTrendIdeas, manufactureLocally, suggestNiches } from "../src/lib/localFactory";
import { resolveLlmProvider } from "../src/lib/llmProvider";
import { renderProductHtml } from "../src/lib/productPage";
import { acceptAiInsights, insightsFromGoogleTopics, parseGoogleTrendsRss, trendForNiche } from "../src/lib/trends";
import { usabilityIssues } from "../src/lib/usability";
import { ETSY_PROMPT_PACK_NOTICE, type ProductDocument, type ProductType } from "../src/types";

const product = (id: string, name: string, code: string): ProductType => ({ id, name, code, spec: "", ico: null });

assert.equal(resolveLlmProvider({}).provider, "deepseek");
assert.equal(resolveLlmProvider({}).model, "deepseek-chat");
assert.equal(resolveLlmProvider({}).baseUrl, "https://api.deepseek.com");
assert.equal(resolveLlmProvider({ DEEPSEEK_MODEL: "deepseek-reasoner" }).model, "deepseek-reasoner");
assert.equal(resolveLlmProvider({ LLM_PROVIDER: "gemini" }).provider, "gemini");
assert.equal(resolveLlmProvider({ LLM_PROVIDER: "openai" }).provider, "openai");
assert.equal(resolveLlmProvider({ LLM_PROVIDER: "nvidia" }).provider, "nvidia");

assert.equal(detectLocalFormat("AI prompt workflows"), "prompts");
assert.equal(detectLocalFormat("Cold email scripts"), "templates");
assert.equal(detectLocalFormat("Launch audit system"), "checklist");
assert.equal(detectLocalFormat("Beginner handbook"), "guide");
assert.equal(detectLocalFormat("Daily focus"), "planner");

assert.equal(suggestNiches("creator economy").length, 5);
const trends = localTrendIdeas("creator economy");
assert.equal(trends.length, 5);
assert.ok(trends.every((idea) => idea.source === "starter" && idea.whyTrending.startsWith("Demand-research starter:")));

const planner = manufactureLocally(
  product("planner", "Planner / Workbook", "30-day structure"),
  "Vegan Meal Prep Beginners",
  "weeknight cooking",
  "English",
);
assert.equal(planner.document?.readiness, "followable");
assert.equal(planner.document?.planner?.days.length, 30);
const dayActions = planner.document?.planner?.days.map((day) => day.action) ?? [];
assert.equal(new Set(dayActions).size, 30);
assert.match(dayActions[0], /breakfast/i);
assert.match(dayActions[0], /pan|container/i);
assert.doesNotMatch(planner.productContent, /complete one focused task/i);
assert.equal(usabilityIssues(planner.document as ProductDocument).length, 0);
assert.equal(planner.etsyEligible, true);
assert.equal(planner.etsyTags.length <= 13, true);
assert.ok(planner.etsyTags.every((tag) => tag.length <= 20));

const prompts = manufactureLocally(
  product("prompts", "Prompt Pack (Gumroad only)", "50 copy-paste prompts"),
  "local retailers",
  "practical",
  "English",
);
assert.equal(prompts.document?.prompts?.groups.reduce((sum, group) => sum + group.items.length, 0), 50);
assert.equal(prompts.etsyEligible, false);
assert.equal(prompts.etsyTitle, ETSY_PROMPT_PACK_NOTICE);
assert.deepEqual(prompts.etsyTags, []);
assert.equal(prompts.document?.readiness, "structured-starter");

const starter = manufactureLocally(
  product("planner", "Planner / Workbook", "30-day structure"),
  "independent consultants",
  "evidence-led",
  "English",
);
assert.equal(starter.document?.readiness, "structured-starter");
assert.match(starter.productContent, /### Day 30/);
const starterActions = starter.document?.planner?.days.map((day) => day.action) ?? [];
assert.equal(new Set(starterActions).size, 30);
assert.equal(usabilityIssues(starter.document as ProductDocument).length, 0);

const swipe = manufactureLocally(product("swipe", "Swipe File", "75 creative hooks"), "fitness coaches", "direct", "English");
assert.equal(swipe.document?.swipe?.groups.reduce((sum, group) => sum + group.hooks.length, 0), 75);

const filler: ProductDocument = {
  format: "planner",
  niche: "independent consultants",
  angle: "",
  language: "English",
  title: "Independent Consultants Planner",
  readiness: "followable",
  intro: "Built for independent consultants. Complete one focused task each day.",
  brief: {
    audience: "independent consultants",
    situation: "this week",
    constraint: "one hour",
    outcome: "a finished note",
    materials: ["notebook"],
    boundary: "Not professional advice.",
  },
  planner: {
    days: Array.from({ length: 30 }, (_, index) => ({
      day: index + 1,
      theme: "Focus",
      action: "Complete one focused task that advances the niche.",
      artifact: "Note",
      evidence: "What changed?",
    })),
    reviews: [1, 2, 3, 4].map((week) => ({ week, prompt: "Review the week." })),
    closing: "Done",
  },
};
const fillerIssues = usabilityIssues(filler);
assert.ok(fillerIssues.some((issue) => /complete one focused task/i.test(issue)));
assert.ok(fillerIssues.some((issue) => /duplicate/i.test(issue)));

const rss = `<?xml version="1.0"?><rss><channel><item><title>vegan meal prep</title><ht:approx_traffic>20000+</ht:approx_traffic><pubDate>Mon, 30 Nov 2026 08:00:00 -0500</pubDate></item><item><title>jacksonville weather</title><ht:approx_traffic>1000+</ht:approx_traffic><pubDate>Mon, 30 Nov 2026 02:40:00 -0800</pubDate></item></channel></rss>`;
const topics = parseGoogleTrendsRss(rss);
assert.equal(topics[0].title, "vegan meal prep");
assert.equal(topics[0].traffic, "20000+");
const live = insightsFromGoogleTopics(topics, "vegan meal prep");
assert.equal(live[0].source, "google");
assert.match(live[0].whyTrending, /vegan meal prep/);
assert.match(live[0].whyTrending, /20000\+/);
assert.doesNotMatch(live[0].whyTrending, /will be popular|guaranteed/i);
const focusedAway = insightsFromGoogleTopics(topics, "unrelated hobby");
assert.match(focusedAway[0].whyTrending, /did not mention/i);

const accepted = acceptAiInsights({
  insights: [
    { topicTitle: "vegan meal prep", niche: "Weeknight vegan cooks", exampleConcept: "Vegan Prep Checklist", whyTrending: "People are searching vegan meal prep today.", buyerSignal: "They want dinners they can pack tonight.", traffic: "999999" },
    { topicTitle: "invented topic", niche: "Nope", exampleConcept: "Nope", whyTrending: "invented topic is huge", buyerSignal: "nope" },
  ],
}, topics);
assert.equal(accepted.length, 1);
assert.equal(accepted[0].traffic, "20000+");
assert.equal(accepted[0].source, "google-ai");
assert.equal(trendForNiche("Weeknight vegan cooks", accepted[0])?.topicTitle, "vegan meal prep");
assert.equal(trendForNiche("Pet shop owners", accepted[0]), null);

const timed = manufactureLocally(
  product("planner", "Planner / Workbook", "30-day structure"),
  "Weeknight vegan cooks",
  "",
  "English",
  accepted[0],
);
assert.match(timed.productContent, /vegan meal prep/);
assert.match(timed.productContent, /not a promise the product will sell/);
assert.equal(timed.document?.appeal?.name, "Citrus kitchen");
const html = renderProductHtml(planner);
assert.match(html, /Citrus kitchen/);
assert.match(html, /#65a30d/);
assert.match(html, /A week of vegan meals you can actually cook/);
assert.match(html, /Day 1: Breakfasts you already cook/);

const translatedGuide: ProductDocument = {
  format: "guide",
  niche: "Vegan Meal Prep Beginners",
  angle: "",
  language: "Japanese",
  title: "平日の植物性ごはん準備",
  readiness: "followable",
  intro: "この手引きは、平日に植物性の食事を用意する人のための手順です。医療上の食事指導ではありません。",
  brief: {
    audience: "平日に植物性の食事を用意する人",
    situation: "仕事のあと",
    constraint: "手元の鍋だけ",
    outcome: "翌日の食事が容器に入っている",
    materials: ["鍋"],
    boundary: "治療や栄養指導ではありません。",
  },
  guide: {
    chapters: Array.from({ length: 6 }, (_, index) => ({
      title: `手順${index + 1}`,
      body: "平日に植物性の食事を用意する人は、一つの鍋で作って容器に分ける。".repeat(3),
      example: "レンズ豆のスープを二食分に分ける。",
      nextAction: "容器に日付を書く。",
    })),
  },
};
assert.equal(usabilityIssues(translatedGuide).length, 0);

const translatedPlanner: ProductDocument = {
  ...translatedGuide,
  format: "planner",
  guide: undefined,
  planner: {
    days: Array.from({ length: 30 }, (_, index) => ({
      day: index + 1,
      theme: `日${index + 1}`,
      action: `平日に植物性の食事を用意する人は、手順${index + 1}を終える。`,
      artifact: `結果${index + 1}`,
      evidence: "容器を指差せる。",
    })),
    reviews: [1, 2, 3, 4].map((week) => ({ week, prompt: `週${week}を見直す。` })),
    closing: "一ヶ月を閉じる。",
  },
};
assert.equal(usabilityIssues(translatedPlanner).length, 0);

console.log("PASS local factory smoke");
