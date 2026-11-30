import type { ManufactureResult, ProductTrend, ProductType } from "../types";
import { withAppeal } from "./appeal";
import { buildDocument, listingFor, renderProduct, titleCase } from "./productModel";
import { trendForNiche } from "./trends";
import { assertUsable } from "./usability";

export interface TrendIdea extends ProductTrend {
  source: "starter";
}

const clean = (value: string) => value.trim().replace(/\s+/g, " ");

export function suggestNiches(query: string): string[] {
  const base = titleCase(query);
  if (!base) return [];
  return [
    `${base} Beginners`,
    `${base} Freelancers`,
    `${base} Business Owners`,
    `${base} on a Budget`,
    `${base} 30-Day Challenge`,
  ];
}

export function detectLocalFormat(niche: string): string {
  const value = niche.toLowerCase();
  if (/prompt|\bai\b|chatgpt|automation/.test(value)) return "prompts";
  if (/email|caption|message|script|outreach|proposal/.test(value)) return "templates";
  if (/check|audit|launch|setup|workflow|system/.test(value)) return "checklist";
  if (/copy|headline|hook|sales|marketing|social/.test(value)) return "swipe";
  if (/learn|guide|course|explain|handbook|playbook/.test(value)) return "guide";
  return "planner";
}

export function localTrendIdeas(query: string): TrendIdea[] {
  const topic = titleCase(query || "Digital Product Creators");
  return [
    ["Beginners", "30-Day Quick-Start Workbook", "A narrow first-result offer with a clear completion window."],
    ["Freelancers", "Client Delivery Template Pack", "A practical business-use angle tied to repeatable work."],
    ["Business Owners", "Weekly Operations Checklist", "A recurring workflow product with concrete time-saving value."],
    ["on a Budget", "Low-Cost Resource Planner", "A constraint-led angle that makes the outcome and audience specific."],
    ["Accountability Groups", "Shared Progress Tracker", "A collaborative use case that supports recurring engagement."],
  ].map(([suffix, exampleConcept, whyTrending]) => ({
    niche: `${topic} ${suffix}`,
    exampleConcept,
    whyTrending: `Demand-research starter: ${whyTrending}`,
    buyerSignal: whyTrending,
    momentum: "Research starter, not a live search count",
    source: "starter" as const,
    topicTitle: topic,
  }));
}

export function manufactureLocally(
  product: ProductType,
  rawNiche: string,
  rawAngle: string,
  language: string,
  trend?: ProductTrend | null,
): ManufactureResult {
  const format = product.id as "planner" | "prompts" | "templates" | "guide" | "checklist" | "swipe";
  const document = withAppeal(buildDocument(format, rawNiche, rawAngle, language), trendForNiche(rawNiche, trend));
  assertUsable(document);
  const listing = listingFor(document, product.code);
  return {
    ...listing,
    productTitle: document.title,
    productContent: renderProduct(document),
    originalNiche: clean(rawNiche),
    productId: product.id,
    document,
  };
}
