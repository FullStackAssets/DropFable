import { matchDomain, starterMoves, type DomainMove } from "./domains";
import type {
  GuideChapter,
  ProductDocument,
  ProductFormat,
  PromptGroup,
  SwipeGroup,
  TemplateItem,
} from "./productTypes";
import { ETSY_AI_DISCLOSURE, ETSY_PROMPT_PACK_NOTICE } from "../types";
import { sharesToken } from "./usability";

const FORMAT_LABEL: Record<ProductFormat, string> = {
  planner: "Planner / Workbook",
  prompts: "Prompt Pack",
  templates: "Template Pack",
  guide: "Mini-Guide",
  checklist: "Checklist System",
  swipe: "Swipe File",
};

const OPENERS = [
  "How to finish",
  "Before you start",
  "The simple way to",
  "What to skip when",
  "A 20-minute way to",
  "Stop adding extras before",
  "Write down the result of",
  "Pack only what you need for",
  "Check the evidence after",
  "Repeat tomorrow's version of",
  "Ask someone to watch",
  "Leave a note about",
  "Time yourself while you",
  "Use what you own for",
  "End the day by finishing",
];

export function titleCase(value: string): string {
  return value
    .trim()
    .replace(/\s+/g, " ")
    .split(" ")
    .map((word) => (word ? `${word[0].toUpperCase()}${word.slice(1)}` : word))
    .join(" ");
}

function tasksFor(move: DomainMove, niche: string): string[] {
  return [
    `Clear a workspace for ${move.theme} before you start work for ${niche}.`,
    move.action,
    `Produce ${move.artifact} and put today's date on it.`,
    `Check this evidence before you stop: ${move.evidence}`,
    `Name one thing you will not add while you handle ${move.theme}.`,
    `Set a 25-minute timer and finish only ${move.theme}.`,
    `File ${move.artifact} where you can find it tomorrow morning.`,
    `Write one line on what to repeat or drop after ${move.theme}.`,
  ];
}

function chapterFor(move: DomainMove, niche: string, boundary: string): GuideChapter {
  return {
    title: move.theme,
    body: `${move.action} For ${niche}, the finished piece is ${move.artifact}. ${boundary} Stop when this is true: ${move.evidence}`,
    example: `Example: ${move.action} Leave ${move.artifact} where you will see it tomorrow.`,
    nextAction: move.action,
  };
}

function templateFor(move: DomainMove, niche: string): TemplateItem {
  return {
    title: move.theme,
    purpose: `Help ${niche} finish ${move.theme} without adding extra work.`,
    copy: `Hi [NAME] — ${move.action} I will follow up on [DATE]. The result to look for is ${move.artifact}.`,
    customize: "Replace [NAME] and [DATE] with facts you know. Delete any sentence you cannot stand behind.",
  };
}

function groupsOf<T>(
  moves: DomainMove[],
  names: string[],
  size: number,
  map: (move: DomainMove, index: number, group: string) => T,
  groupName: (name: string, items: T[]) => { name: string; items?: T[]; hooks?: string[]; why?: string },
) {
  return names.map((name, groupIndex) => {
    const items = Array.from({ length: size }, (_, index) => map(moves[(groupIndex * size + index) % moves.length], index, name));
    return groupName(name, items);
  });
}

export function buildDocument(format: ProductFormat, rawNiche: string, angle: string, language: string): ProductDocument {
  const niche = titleCase(rawNiche);
  const seed = matchDomain(niche);
  const moves = seed?.moves ?? starterMoves(niche);
  const boundary = seed?.boundary ?? `Review this starter before you sell it. It is a practical sequence for ${niche}, not professional advice.`;
  const brief = {
    audience: niche,
    situation: seed?.situation ?? `A normal week of work for ${niche}.`,
    constraint: seed?.constraint ?? "Use tools you already have and finish one step at a time.",
    outcome: seed?.outcome ?? `A dated result that shows the next step for ${niche}.`,
    materials: seed?.materials ?? ["a notebook", "a timer", "the materials you already own"],
    boundary,
  };
  const readiness = seed ? "followable" as const : "structured-starter" as const;
  const angleLine = angle.trim() ? ` Direction: ${angle.trim()}.` : "";
  const starterLine = readiness === "structured-starter"
    ? " Structured starter: review every page before you sell it."
    : "";
  const languageLine = language && language !== "English"
    ? ` Browser drafts stay in English. Hosted Deepseek can write the same structure in ${language}.`
    : "";
  const intro = `This ${FORMAT_LABEL[format].toLowerCase()} is for ${niche}.${angleLine} ${brief.situation} ${brief.boundary}${starterLine}${languageLine}`;
  const names = seed?.groups ?? ["Start", "Do the work", "Check", "Adjust", "Repeat"];

  const doc: ProductDocument = {
    format,
    niche,
    angle: angle.trim(),
    language: language || "English",
    title: `${niche} ${FORMAT_LABEL[format]}`,
    readiness,
    intro,
    brief,
  };

  if (format === "planner") {
    const days = moves.slice(0, 30).map((item, index) => {
      const grounded = `${item.theme} ${item.action} ${item.artifact}`;
      return {
        day: index + 1,
        theme: item.theme,
        action: sharesToken(grounded, niche) ? item.action : `${item.action} Do this for ${niche}.`,
        artifact: item.artifact,
        evidence: item.evidence,
      };
    });
    doc.planner = {
      days,
      reviews: [0, 1, 2, 3].map((week) => {
        const themes = days.slice(week * 7, week * 7 + 7).map((day) => day.theme).join(", ");
        return {
          week: week + 1,
          prompt: `Week ${week + 1} for ${niche}: look at ${themes}. Write what you finished, what you skipped, and the one change for the next seven days.`,
        };
      }),
      closing: `Close the month by rewriting the outcome for ${niche}: ${brief.outcome} Keep ${brief.boundary}`,
    };
  }

  if (format === "checklist") {
    doc.checklist = {
      lists: moves.slice(0, 10).map((item) => ({
        title: `${item.theme} for ${niche}`,
        when: `Use this when you are ready to handle ${item.theme}.`,
        tasks: tasksFor(item, niche),
      })),
    };
  }

  if (format === "guide") {
    doc.guide = { chapters: moves.slice(0, 8).map((item) => chapterFor(item, niche, boundary)) };
  }

  if (format === "templates") {
    doc.templates = { items: moves.slice(0, 25).map((item) => templateFor(item, niche)) };
  }

  if (format === "swipe") {
    const built = groupsOf<string>(
      moves,
      names,
      15,
      (item, index, group) => `${OPENERS[index]} ${item.theme.toLowerCase()} for ${niche} (${group}).`,
      (name, hooks) => ({ name, hooks, why: `Use these when ${niche} is working on ${name.toLowerCase()}.` }),
    );
    doc.swipe = { groups: built as SwipeGroup[] };
  }

  if (format === "prompts") {
    const built = groupsOf(
      moves,
      names,
      10,
      (item, _index, group) => ({
        title: `${group}: ${item.theme}`,
        useWhen: `Use this when you are about to work on ${item.theme}.`,
        prompt: `In the ${group} set, help someone who is ${niche}. ${item.action} Ask only for facts they already know. Return ${item.artifact}. Done when: ${item.evidence} ${boundary}`,
      }),
      (name, items) => ({ name, items }),
    );
    doc.prompts = { groups: built as PromptGroup[] };
  }

  return doc;
}

export function renderProduct(doc: ProductDocument): string {
  const appeal = doc.appeal;
  const trend = doc.trend && doc.trend.source !== "starter" ? doc.trend : undefined;
  const lines = [
    `# ${doc.title}`,
    "",
    doc.intro,
    "",
  ];
  if (appeal) {
    lines.push(
      `## Why a buyer stops for this`,
      "",
      appeal.coverLine,
      "",
      appeal.buyerHook,
      "",
      `> ${appeal.pullQuote}`,
      "",
    );
  }
  if (trend) {
    const volume = trend.traffic ? ` Google estimates about ${trend.traffic} searches.` : "";
    const when = trend.pubDate ? ` Listed ${trend.pubDate}.` : "";
    lines.push(
      `## What people are searching`,
      "",
      trend.whyTrending,
      "",
      trend.buyerSignal,
      "",
      `${volume}${when} This is attention right now, not a promise the product will sell.`.trim(),
      "",
    );
  }
  lines.push(
    "## Who this is for",
    "",
    `- Audience: ${doc.brief.audience}`,
    `- Situation: ${doc.brief.situation}`,
    `- Constraint: ${doc.brief.constraint}`,
    `- Outcome: ${doc.brief.outcome}`,
    `- Materials: ${doc.brief.materials.join(", ")}`,
    `- Boundary: ${doc.brief.boundary}`,
    "",
    "## How to use this product",
    "",
    "Do one section at a time. Save the artifact before you start the next section.",
    "",
  );

  if (doc.planner) {
    for (const day of doc.planner.days) {
      lines.push(`### Day ${day.day}: ${day.theme}`, "", `**Action:** ${day.action}`, "", `**Artifact:** ${day.artifact}`, "", `**Evidence:** ${day.evidence}`, "");
    }
    for (const review of doc.planner.reviews) {
      lines.push(`## Weekly review ${review.week}`, "", review.prompt, "");
    }
    lines.push("## Closing", "", doc.planner.closing, "");
  }

  for (const list of doc.checklist?.lists ?? []) {
    lines.push(`## ${list.title}`, "", list.when, "", ...list.tasks.map((task) => `- [ ] ${task}`), "");
  }

  for (const chapter of doc.guide?.chapters ?? []) {
    lines.push(`## ${chapter.title}`, "", chapter.body, "", `**Example:** ${chapter.example}`, "", `**Next action:** ${chapter.nextAction}`, "");
  }

  for (const [index, item] of (doc.templates?.items ?? []).entries()) {
    lines.push(`## Template ${index + 1}: ${item.title}`, "", `**Purpose:** ${item.purpose}`, "", item.copy, "", `**Customize:** ${item.customize}`, "");
  }

  for (const group of doc.swipe?.groups ?? []) {
    lines.push(`## ${group.name}`, "", group.why, "", ...group.hooks.map((hook, index) => `${index + 1}. ${hook}`), "");
  }

  for (const group of doc.prompts?.groups ?? []) {
    lines.push(`## ${group.name}`, "");
    for (const [index, item] of group.items.entries()) {
      lines.push(`### ${index + 1}. ${item.title}`, "", item.prompt, "", `Use this when: ${item.useWhen}`, "");
    }
  }

  return lines.join("\n").trim();
}

export function listingFor(doc: ProductDocument, code: string): {
  etsyTitle: string;
  priceRecommendationValue: string;
  listingDescription: string;
  etsyTags: string[];
  gumroadBlurb: string;
  etsyEligible: boolean;
} {
  const etsyEligible = doc.format !== "prompts";
  const price = doc.format === "guide" ? "$19" : doc.format === "prompts" || doc.format === "swipe" ? "$12" : "$15";
  const tags = Array.from(new Set([
    ...doc.niche.toLowerCase().replace(/[^a-z0-9 ]/g, "").split(" ").filter((word) => word.length > 2),
    doc.format,
    "digital download",
    "printable",
  ])).map((tag) => tag.slice(0, 20)).slice(0, 13);
  const inside = doc.format === "planner"
    ? "30 separate days, 4 weekly reviews, and a closing page"
    : doc.format === "checklist"
      ? "10 checklists"
      : doc.format === "guide"
        ? "6 to 8 chapters with examples"
        : doc.format === "templates"
          ? "25 fill-in messages"
          : doc.format === "swipe"
            ? "75 hooks in 5 groups"
            : "50 prompts in 5 groups";
  const description = `${doc.title} is a ${code} for ${doc.niche}. Inside: ${inside}. Outcome: ${doc.brief.outcome} ${doc.brief.boundary}`;
  return {
    etsyEligible,
    etsyTitle: etsyEligible ? `${doc.title} | Digital Download`.slice(0, 140) : ETSY_PROMPT_PACK_NOTICE,
    etsyTags: etsyEligible ? tags : [],
    priceRecommendationValue: price,
    listingDescription: etsyEligible ? `${description}\n\n${ETSY_AI_DISCLOSURE}` : `${description}\n\n${ETSY_PROMPT_PACK_NOTICE}`,
    gumroadBlurb: `${doc.title} gives ${doc.niche} a product they can follow this week. ${doc.brief.outcome}`,
  };
}

export function coerceDocument(
  raw: unknown,
  ctx: { format: ProductFormat; niche: string; angle?: string; language?: string },
): ProductDocument {
  const record = raw && typeof raw === "object" ? raw as Record<string, unknown> : {};
  const source = record.document && typeof record.document === "object"
    ? record.document as Record<string, any>
    : record as Record<string, any>;
  const brief = source.brief && typeof source.brief === "object" ? source.brief : {};
  return {
    format: ctx.format,
    niche: ctx.niche,
    angle: ctx.angle?.trim() || String(source.angle || ""),
    language: ctx.language || String(source.language || "English"),
    title: String(source.title || ""),
    readiness: source.readiness === "structured-starter" ? "structured-starter" : "followable",
    intro: String(source.intro || ""),
    brief: {
      audience: String(brief.audience || ctx.niche),
      situation: String(brief.situation || ""),
      constraint: String(brief.constraint || ""),
      outcome: String(brief.outcome || ""),
      materials: Array.isArray(brief.materials) ? brief.materials.map(String) : [],
      boundary: String(brief.boundary || ""),
    },
    planner: source.planner,
    checklist: source.checklist,
    guide: source.guide,
    templates: source.templates,
    swipe: source.swipe,
    prompts: source.prompts,
  };
}

export function formatInstructions(format: ProductFormat): string {
  const shared = "Return JSON with keys document, etsyTitle, priceRecommendationValue, listingDescription, etsyTags, gumroadBlurb. document.format, document.niche, document.title, document.intro, document.readiness, and document.brief are required. brief has audience, situation, constraint, outcome, materials, and boundary. Use concrete actions a person can finish this week. No medical treatment, legal advice, or income promises. Do not repeat the same sentence.";
  const body: Record<ProductFormat, string> = {
    planner: "document.planner.days must be 30 objects with day, theme, action, artifact, and evidence. Actions must be unique. document.planner.reviews must be 4 objects with week and prompt that name that week's themes. Include closing.",
    checklist: "document.checklist.lists must be 10 objects with title, when, and 8 to 15 unique tasks.",
    guide: "document.guide.chapters must be 6 to 8 objects with title, body of at least a paragraph, example, and nextAction.",
    templates: "document.templates.items must be 25 objects with title, purpose, copy, and customize. Brackets only for facts the buyer knows, such as [NAME] and [DATE].",
    swipe: "document.swipe.groups must contain 75 hooks total, in 5 groups with name, why, and hooks. Do not rotate one sentence frame.",
    prompts: "document.prompts.groups must be 5 groups of 10 items with title, prompt, and useWhen. This pack is Gumroad-only.",
  };
  return `${shared} ${body[format]}`;
}
