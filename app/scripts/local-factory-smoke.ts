import assert from "node:assert/strict";
import { detectLocalFormat, localTrendIdeas, manufactureLocally, suggestNiches } from "../src/lib/localFactory";
import { resolveLlmProvider } from "../src/lib/llmProvider";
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

console.log("PASS local factory smoke");
