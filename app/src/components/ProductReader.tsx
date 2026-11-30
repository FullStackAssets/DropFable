import { useState } from "react";
import { Download, Loader2, X } from "lucide-react";
import type { ManufactureResult, ProductAppeal } from "../types";
import { ETSY_AI_DISCLOSURE, ETSY_PROMPT_PACK_NOTICE } from "../types";
import { appealFor } from "../lib/appeal";
import { exportSalesKit } from "../lib/salesKit";

interface ProductReaderProps {
  item: ManufactureResult;
  onClose?: () => void;
  siblings?: ManufactureResult[];
  onSelect?: (index: number) => void;
  selectedIndex?: number;
}

export function ProductReader({ item, onClose, siblings, onSelect, selectedIndex = 0 }: ProductReaderProps) {
  const [kitBusy, setKitBusy] = useState(false);
  const doc = item.document;
  const look = doc?.appeal ?? appealFor(item.originalNiche || item.productTitle || "This download");
  const etsyOk = item.etsyEligible !== false && item.productId !== "prompts";

  const downloadKit = async () => {
    setKitBusy(true);
    try {
      await exportSalesKit(item);
    } finally {
      setKitBusy(false);
    }
  };

  return (
    <div className="rounded-2xl shadow-sm border overflow-hidden" style={{ background: look.paper, borderColor: look.mist, color: look.ink }}>
      <div className="px-5 sm:px-8 py-6 text-white" style={{ background: `linear-gradient(135deg, ${look.accent}, ${look.sun})` }}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/80">{look.name}</p>
            <p className="text-xs font-medium uppercase tracking-wider text-white/80 mt-2">{item.originalNiche}</p>
            <h3 className="text-2xl sm:text-3xl font-bold mt-1">{item.productTitle}</h3>
            <p className="mt-3 text-base text-white/95 max-w-xl">{look.coverLine}</p>
          </div>
          {onClose && (
            <button onClick={onClose} className="p-2 text-white/80 hover:text-white" aria-label="Close reader">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
        <p className="mt-4 max-w-xl text-sm text-white/90">{look.buyerHook}</p>
        <p className="mt-4 border-l-4 border-white/80 pl-3 text-sm italic">{look.pullQuote}</p>
        {doc?.readiness === "structured-starter" && (
          <p className="mt-4 text-sm text-amber-950 bg-amber-100 rounded-lg px-3 py-2">
            Structured starter. Review every page before you sell it.
          </p>
        )}
        {doc?.readiness === "followable" && (
          <p className="mt-4 text-sm text-white/90">Ready to follow, then edit before you publish.</p>
        )}
      </div>

      {siblings && siblings.length > 1 && onSelect && (
        <div className="flex gap-2 overflow-x-auto px-5 sm:px-8 py-3 border-b" style={{ borderColor: look.mist }}>
          {siblings.map((sibling, index) => (
            <button
              key={`${sibling.productId}-${index}`}
              onClick={() => onSelect(index)}
              className="shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border"
              style={index === selectedIndex
                ? { background: look.accent, color: "white", borderColor: look.accent }
                : { background: "white", color: look.ink, borderColor: look.mist }}
            >
              {sibling.productTitle}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="px-5 sm:px-8 py-6 max-h-[70vh] overflow-y-auto text-sm leading-relaxed break-words">
          <h4 className="font-semibold mb-2">Why a buyer stops for this</h4>
          {doc?.trend && doc.trend.source !== "starter" && (
            <section className="mb-5 rounded-xl border px-4 py-3" style={{ background: look.mist, borderColor: look.sun }}>
              <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: look.sun }}>What people are searching</p>
              <p className="mt-1 font-semibold">Google US daily trends: {doc.trend.topicTitle}</p>
              <p className="mt-1">{doc.trend.whyTrending}</p>
              <p className="mt-1">{doc.trend.buyerSignal}</p>
              <p className="mt-2 text-xs opacity-75">{doc.trend.momentum}. Attention right now, not a promise the product will sell.</p>
            </section>
          )}
          {doc ? <StructuredBody item={item} look={look} /> : (
            <pre className="whitespace-pre-wrap font-sans">{item.productContent}</pre>
          )}
        </div>
        <aside className="border-t lg:border-t-0 lg:border-l px-5 py-6 space-y-4" style={{ background: "rgba(255,255,255,0.72)", borderColor: look.mist }}>
          <div>
            <p className="text-xs uppercase tracking-wider opacity-70">Price</p>
            <p className="font-semibold">{item.priceRecommendationValue}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider opacity-70">Gumroad</p>
            <p>{item.gumroadBlurb}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider opacity-70">Etsy</p>
            {etsyOk ? (
              <>
                <p className="font-medium">{item.etsyTitle}</p>
                <p className="mt-2 text-xs opacity-80">{(item.etsyTags || []).join(", ")}</p>
                <p className="mt-2 whitespace-pre-wrap">{item.listingDescription}</p>
              </>
            ) : (
              <p>{ETSY_PROMPT_PACK_NOTICE}</p>
            )}
          </div>
          {etsyOk && !item.listingDescription?.includes(ETSY_AI_DISCLOSURE) && (
            <p className="text-xs opacity-70">{ETSY_AI_DISCLOSURE}</p>
          )}
          <button
            onClick={downloadKit}
            disabled={kitBusy}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-white disabled:opacity-50"
            style={{ background: look.ink }}
          >
            {kitBusy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            Download sales kit
          </button>
        </aside>
      </div>
    </div>
  );
}

function StructuredBody({ item, look }: { item: ManufactureResult; look: ProductAppeal }) {
  const doc = item.document;
  if (!doc) return null;
  return (
    <div className="space-y-4">
      <p>{doc.intro}</p>
      <section className="rounded-xl bg-white/80 px-4 py-3">
        <h4 className="font-semibold mb-2">Who this is for</h4>
        <ul className="space-y-1">
          <li>Audience: {doc.brief.audience}</li>
          <li>Situation: {doc.brief.situation}</li>
          <li>Constraint: {doc.brief.constraint}</li>
          <li>Outcome: {doc.brief.outcome}</li>
          <li>Materials: {doc.brief.materials.join(", ")}</li>
          <li>Boundary: {doc.brief.boundary}</li>
        </ul>
      </section>
      {doc.planner?.days.map((day) => (
        <section key={day.day} id={`day-${day.day}`} className="rounded-xl bg-white px-4 py-3 flex gap-3">
          <span className="shrink-0 w-8 h-8 rounded-full text-white text-xs font-bold grid place-items-center" style={{ background: day.day % 2 ? look.accent : look.sun }}>{day.day}</span>
          <div>
            <h4 className="font-semibold">Day {day.day}: {day.theme}</h4>
            <p className="mt-1"><span className="font-medium">Action.</span> {day.action}</p>
            <p><span className="font-medium">Artifact.</span> {day.artifact}</p>
            <p><span className="font-medium">Evidence.</span> {day.evidence}</p>
          </div>
        </section>
      ))}
      {doc.planner?.reviews.map((review) => (
        <section key={review.week} className="rounded-xl px-4 py-3" style={{ background: look.mist }}>
          <h4 className="font-semibold">Weekly review {review.week}</h4>
          <p>{review.prompt}</p>
        </section>
      ))}
      {doc.planner && <p className="rounded-xl bg-white px-4 py-3">{doc.planner.closing}</p>}
      {doc.checklist?.lists.map((list) => (
        <section key={list.title} className="rounded-xl bg-white px-4 py-3">
          <h4 className="font-semibold">{list.title}</h4>
          <p className="opacity-70 mb-2">{list.when}</p>
          <ul className="list-disc pl-5 space-y-1">
            {list.tasks.map((task) => <li key={task}>{task}</li>)}
          </ul>
        </section>
      ))}
      {doc.guide?.chapters.map((chapter) => (
        <section key={chapter.title} className="rounded-xl bg-white px-4 py-3">
          <h4 className="font-semibold">{chapter.title}</h4>
          <p className="mt-1">{chapter.body}</p>
          <p className="mt-2"><span className="font-medium">Example.</span> {chapter.example}</p>
          <p><span className="font-medium">Next action.</span> {chapter.nextAction}</p>
        </section>
      ))}
      {doc.templates?.items.map((template, index) => (
        <section key={`${template.title}-${index}`} className="rounded-xl bg-white px-4 py-3">
          <h4 className="font-semibold">Template {index + 1}: {template.title}</h4>
          <p className="opacity-70">{template.purpose}</p>
          <p className="mt-2 whitespace-pre-wrap">{template.copy}</p>
          <p className="mt-1 opacity-70">{template.customize}</p>
        </section>
      ))}
      {doc.swipe?.groups.map((group) => (
        <section key={group.name} className="rounded-xl bg-white px-4 py-3">
          <h4 className="font-semibold">{group.name}</h4>
          <p className="opacity-70 mb-2">{group.why}</p>
          <ol className="list-decimal pl-5 space-y-1">
            {group.hooks.map((hook) => <li key={hook}>{hook}</li>)}
          </ol>
        </section>
      ))}
      {doc.prompts?.groups.map((group) => (
        <section key={group.name} className="rounded-xl bg-white px-4 py-3">
          <h4 className="font-semibold">{group.name}</h4>
          {group.items.map((prompt) => (
            <div key={prompt.title} className="mt-3">
              <p className="font-medium">{prompt.title}</p>
              <p className="mt-1 whitespace-pre-wrap">{prompt.prompt}</p>
              <p className="opacity-70">{prompt.useWhen}</p>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
