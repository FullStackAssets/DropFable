import { matchDomain } from "./domains";
import type { ProductAppeal, ProductDocument, ProductTrend } from "./productTypes";

const LOOKS: Record<string, Omit<ProductAppeal, "coverLine" | "buyerHook" | "pullQuote">> = {
  "vegan-meal-prep": { name: "Citrus kitchen", ink: "#14532d", paper: "#f7fee7", accent: "#65a30d", sun: "#f97316", mist: "#ecfccb" },
  "adhd-college": { name: "Amber focus", ink: "#7c2d12", paper: "#fff7ed", accent: "#ea580c", sun: "#0f766e", mist: "#ffedd5" },
  "real-estate": { name: "Harbor blue", ink: "#1e3a8a", paper: "#eff6ff", accent: "#2563eb", sun: "#f59e0b", mist: "#dbeafe" },
  "pet-shop": { name: "Market pink", ink: "#9d174d", paper: "#fff1f2", accent: "#db2777", sun: "#eab308", mist: "#fce7f3" },
  "indie-hacker": { name: "Violet build", ink: "#4c1d95", paper: "#f5f3ff", accent: "#7c3aed", sun: "#06b6d4", mist: "#ede9fe" },
  default: { name: "Coral signal", ink: "#9a3412", paper: "#fff7ed", accent: "#ea580c", sun: "#0284c7", mist: "#ffedd5" },
};

const LINES: Record<string, Pick<ProductAppeal, "coverLine" | "buyerHook" | "pullQuote">> = {
  "vegan-meal-prep": {
    coverLine: "A week of vegan meals you can actually cook",
    buyerHook: "Shop once, label the containers, and eat the food you already know how to make.",
    pullQuote: "Three breakfasts. One pot of soup. No extra ingredients.",
  },
  "adhd-college": {
    coverLine: "A class week you can start in ten minutes",
    buyerHook: "Open the bag, set a timer, and leave class with one finished page.",
    pullQuote: "The next class starts with the page you already packed.",
  },
  "real-estate": {
    coverLine: "Follow-ups a new agent can send this week",
    buyerHook: "Write the note, name the next date, and keep the promise you can keep.",
    pullQuote: "One client. One next step. A date you can point to.",
  },
  "pet-shop": {
    coverLine: "A shop day the animals and the counter can both survive",
    buyerHook: "Open, feed, clean, and close with the same list every day.",
    pullQuote: "Sick animals go to a vet. The list covers the shop, not a diagnosis.",
  },
  "indie-hacker": {
    coverLine: "A build week with something a person can click",
    buyerHook: "Ship one small change, write down what broke, and do the next change.",
    pullQuote: "A working page beats a plan that only talks about revenue.",
  },
};

export function appealFor(niche: string): ProductAppeal {
  const seed = matchDomain(niche);
  const look = LOOKS[seed?.id || "default"] || LOOKS.default;
  const lines = LINES[seed?.id || ""] || {
    coverLine: `A ${niche} download a buyer can start today`,
    buyerHook: "Each page names the action, the thing they finish, and how they know it is done.",
    pullQuote: "One finished page is worth more than a pile of ideas.",
  };
  return { ...look, ...lines };
}

export function withAppeal(doc: ProductDocument, trend?: ProductTrend | null): ProductDocument {
  const live = trend && trend.source !== "starter" ? trend : undefined;
  return { ...doc, appeal: appealFor(doc.niche), trend: live };
}
