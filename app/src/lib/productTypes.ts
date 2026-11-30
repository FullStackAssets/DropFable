export type ProductFormat = "planner" | "prompts" | "templates" | "guide" | "checklist" | "swipe";
export type Readiness = "followable" | "structured-starter";

export interface LifeBrief {
  audience: string;
  situation: string;
  constraint: string;
  outcome: string;
  materials: string[];
  boundary: string;
}

export interface PlannerDay {
  day: number;
  theme: string;
  action: string;
  artifact: string;
  evidence: string;
}

export interface WeeklyReview {
  week: number;
  prompt: string;
}

export interface ChecklistList {
  title: string;
  when: string;
  tasks: string[];
}

export interface GuideChapter {
  title: string;
  body: string;
  example: string;
  nextAction: string;
}

export interface TemplateItem {
  title: string;
  purpose: string;
  copy: string;
  customize: string;
}

export interface SwipeGroup {
  name: string;
  why: string;
  hooks: string[];
}

export interface PromptItem {
  title: string;
  prompt: string;
  useWhen: string;
}

export interface PromptGroup {
  name: string;
  items: PromptItem[];
}

export interface ProductDocument {
  format: ProductFormat;
  niche: string;
  angle: string;
  language: string;
  title: string;
  readiness: Readiness;
  intro: string;
  brief: LifeBrief;
  planner?: { days: PlannerDay[]; reviews: WeeklyReview[]; closing: string };
  checklist?: { lists: ChecklistList[] };
  guide?: { chapters: GuideChapter[] };
  templates?: { items: TemplateItem[] };
  swipe?: { groups: SwipeGroup[] };
  prompts?: { groups: PromptGroup[] };
}
