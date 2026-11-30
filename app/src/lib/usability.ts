import type { ProductDocument } from "./productTypes";

const BANNED = [
  "complete one focused task",
  "smallest useful result",
  "move from [current state]",
  "act as a research specialist",
  "act as a review specialist",
];

function tokens(value: string): string[] {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 3);
}

export function sharesToken(value: string, niche: string): boolean {
  const nicheTokens = new Set(tokens(niche));
  if (nicheTokens.size === 0) return value.toLowerCase().includes(niche.trim().toLowerCase());
  return tokens(value).some((word) => nicheTokens.has(word));
}

function duplicates(values: string[]): boolean {
  const seen = new Set<string>();
  for (const value of values) {
    const key = value.trim().toLowerCase();
    if (!key || seen.has(key)) return true;
    seen.add(key);
  }
  return false;
}

export function usabilityIssues(doc: ProductDocument): string[] {
  const issues: string[] = [];
  const english = !doc.language || doc.language === "English";
  const blob = JSON.stringify(doc);
  if (english) {
    for (const phrase of BANNED) {
      if (blob.toLowerCase().includes(phrase)) issues.push(`Banned filler phrase: ${phrase}`);
    }
  }
  const audience = doc.brief?.audience?.trim() || "";
  const localizedAudience = Boolean(audience) && audience.toLowerCase() !== doc.niche.trim().toLowerCase();
  if (!doc.title?.trim() || (english && !sharesToken(doc.title, doc.niche))) {
    issues.push("Title must name the niche.");
  }
  if (!doc.intro || doc.intro.trim().length < 40 || (english && !sharesToken(doc.intro, doc.niche))) {
    issues.push("Intro must describe this niche in a full sentence.");
  }
  if (!english && localizedAudience && !`${doc.title} ${doc.intro}`.includes(audience)) {
    issues.push("Title or intro must name the audience.");
  }
  if (!doc.brief?.outcome || !doc.brief.boundary) {
    issues.push("Life brief needs an outcome and a boundary.");
  }

  if (doc.format === "planner") {
    const days = doc.planner?.days ?? [];
    if (days.length !== 30) issues.push("Planner needs 30 days.");
    if (duplicates(days.map((day) => day.action))) issues.push("Planner day actions must be unique, not duplicates.");
    if (english) {
      const grounded = days.filter((day) => sharesToken(`${day.theme} ${day.action} ${day.artifact}`, doc.niche)).length;
      if (grounded < 10) issues.push("At least 10 planner days must mention the niche.");
    } else if (localizedAudience) {
      const dayText = days.map((day) => `${day.theme} ${day.action} ${day.artifact}`).join("\n");
      if (!dayText.includes(audience)) issues.push("Planner days must mention the audience.");
    }
    if ((doc.planner?.reviews.length ?? 0) !== 4) issues.push("Planner needs 4 weekly reviews.");
  }

  if (doc.format === "checklist") {
    const lists = doc.checklist?.lists ?? [];
    if (lists.length !== 10) issues.push("Checklist needs 10 lists.");
    if (duplicates(lists.map((list) => list.title))) issues.push("Checklist titles must be unique, not duplicates.");
    if (lists.some((list) => list.tasks.length < 8 || list.tasks.length > 15)) {
      issues.push("Each checklist needs 8 to 15 tasks.");
    }
  }

  if (doc.format === "guide") {
    const chapters = doc.guide?.chapters ?? [];
    if (chapters.length < 6 || chapters.length > 8) issues.push("Guide needs 6 to 8 chapters.");
    if (chapters.some((chapter) => chapter.body.trim().length < 80 || !chapter.example.trim() || !chapter.nextAction.trim())) {
      issues.push("Each chapter needs a worked example, a next action, and a full paragraph.");
    }
  }

  if (doc.format === "templates") {
    const items = doc.templates?.items ?? [];
    if (items.length !== 25) issues.push("Template pack needs 25 templates.");
    if (duplicates(items.map((item) => item.purpose))) issues.push("Template purposes must be unique, not duplicates.");
  }

  if (doc.format === "swipe") {
    const hooks = doc.swipe?.groups.flatMap((group) => group.hooks) ?? [];
    if (hooks.length !== 75) issues.push("Swipe file needs 75 hooks.");
    const stems = new Set(hooks.map((hook) => hook.trim().split(/\s+/).slice(0, 3).join(" ").toLowerCase()));
    if (stems.size < 8) issues.push("Swipe hooks must not rotate a single frame.");
  }

  if (doc.format === "prompts") {
    const items = doc.prompts?.groups.flatMap((group) => group.items) ?? [];
    if (items.length !== 50) issues.push("Prompt pack needs 50 prompts.");
    if (duplicates(items.map((item) => item.prompt))) issues.push("Prompts must be unique, not duplicates.");
    if ((doc.prompts?.groups.length ?? 0) !== 5) issues.push("Prompt pack needs 5 groups.");
  }

  return issues;
}

export function assertUsable(doc: ProductDocument): void {
  const issues = usabilityIssues(doc);
  if (issues.length) {
    throw new Error(issues.join(" "));
  }
}
