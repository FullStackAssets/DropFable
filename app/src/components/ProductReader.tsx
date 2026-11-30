import { useState } from "react";
import { Download, Loader2, X } from "lucide-react";
import type { ManufactureResult } from "../types";
import { ETSY_AI_DISCLOSURE, ETSY_PROMPT_PACK_NOTICE } from "../types";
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
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="flex items-start justify-between gap-4 px-5 sm:px-8 py-5 border-b border-gray-100">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-emerald-700">{item.originalNiche}</p>
          <h3 className="text-2xl font-bold text-gray-900 mt-1">{item.productTitle}</h3>
          {doc?.readiness === "structured-starter" && (
            <p className="mt-2 text-sm text-amber-800 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2">
              Structured starter. Review every page before you sell it.
            </p>
          )}
          {doc?.readiness === "followable" && (
            <p className="mt-2 text-sm text-emerald-800">Ready to follow, then edit before you publish.</p>
          )}
        </div>
        {onClose && (
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-700" aria-label="Close reader">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {siblings && siblings.length > 1 && onSelect && (
        <div className="flex gap-2 overflow-x-auto px-5 sm:px-8 py-3 border-b border-gray-100">
          {siblings.map((sibling, index) => (
            <button
              key={`${sibling.productId}-${index}`}
              onClick={() => onSelect(index)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border ${index === selectedIndex ? "bg-emerald-600 text-white border-emerald-600" : "border-gray-200 text-gray-600"}`}
            >
              {sibling.productTitle}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="px-5 sm:px-8 py-6 max-h-[70vh] overflow-y-auto text-sm text-gray-800 leading-relaxed break-words">
          {doc ? <StructuredBody item={item} /> : (
            <pre className="whitespace-pre-wrap font-sans">{item.productContent}</pre>
          )}
        </div>
        <aside className="border-t lg:border-t-0 lg:border-l border-gray-100 px-5 py-6 bg-gray-50 space-y-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-gray-500">Price</p>
            <p className="font-semibold text-gray-900">{item.priceRecommendationValue}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-gray-500">Gumroad</p>
            <p>{item.gumroadBlurb}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-gray-500">Etsy</p>
            {etsyOk ? (
              <>
                <p className="font-medium text-gray-900">{item.etsyTitle}</p>
                <p className="mt-2 text-xs text-gray-600">{(item.etsyTags || []).join(", ")}</p>
                <p className="mt-2 whitespace-pre-wrap">{item.listingDescription}</p>
              </>
            ) : (
              <p className="text-amber-800">{ETSY_PROMPT_PACK_NOTICE}</p>
            )}
          </div>
          {etsyOk && !item.listingDescription?.includes(ETSY_AI_DISCLOSURE) && (
            <p className="text-xs text-gray-500">{ETSY_AI_DISCLOSURE}</p>
          )}
          <button
            onClick={downloadKit}
            disabled={kitBusy}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800 disabled:opacity-50"
          >
            {kitBusy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            Download sales kit
          </button>
        </aside>
      </div>
    </div>
  );
}

function StructuredBody({ item }: { item: ManufactureResult }) {
  const doc = item.document;
  if (!doc) return null;
  return (
    <div className="space-y-6">
      <p>{doc.intro}</p>
      <section>
        <h4 className="font-semibold text-gray-900 mb-2">Who this is for</h4>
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
        <section key={day.day} id={`day-${day.day}`}>
          <h4 className="font-semibold text-gray-900">Day {day.day}: {day.theme}</h4>
          <p className="mt-1"><span className="font-medium">Action.</span> {day.action}</p>
          <p><span className="font-medium">Artifact.</span> {day.artifact}</p>
          <p><span className="font-medium">Evidence.</span> {day.evidence}</p>
        </section>
      ))}
      {doc.planner?.reviews.map((review) => (
        <section key={review.week}>
          <h4 className="font-semibold text-gray-900">Weekly review {review.week}</h4>
          <p>{review.prompt}</p>
        </section>
      ))}
      {doc.planner && <p>{doc.planner.closing}</p>}
      {doc.checklist?.lists.map((list) => (
        <section key={list.title}>
          <h4 className="font-semibold text-gray-900">{list.title}</h4>
          <p className="text-gray-500 mb-2">{list.when}</p>
          <ul className="list-disc pl-5 space-y-1">
            {list.tasks.map((task) => <li key={task}>{task}</li>)}
          </ul>
        </section>
      ))}
      {doc.guide?.chapters.map((chapter) => (
        <section key={chapter.title}>
          <h4 className="font-semibold text-gray-900">{chapter.title}</h4>
          <p className="mt-1">{chapter.body}</p>
          <p className="mt-2"><span className="font-medium">Example.</span> {chapter.example}</p>
          <p><span className="font-medium">Next action.</span> {chapter.nextAction}</p>
        </section>
      ))}
      {doc.templates?.items.map((template, index) => (
        <section key={`${template.title}-${index}`}>
          <h4 className="font-semibold text-gray-900">Template {index + 1}: {template.title}</h4>
          <p className="text-gray-500">{template.purpose}</p>
          <p className="mt-2 whitespace-pre-wrap">{template.copy}</p>
          <p className="mt-1 text-gray-500">{template.customize}</p>
        </section>
      ))}
      {doc.swipe?.groups.map((group) => (
        <section key={group.name}>
          <h4 className="font-semibold text-gray-900">{group.name}</h4>
          <p className="text-gray-500 mb-2">{group.why}</p>
          <ol className="list-decimal pl-5 space-y-1">
            {group.hooks.map((hook) => <li key={hook}>{hook}</li>)}
          </ol>
        </section>
      ))}
      {doc.prompts?.groups.map((group) => (
        <section key={group.name}>
          <h4 className="font-semibold text-gray-900">{group.name}</h4>
          {group.items.map((prompt) => (
            <div key={prompt.title} className="mt-3">
              <p className="font-medium">{prompt.title}</p>
              <p className="mt-1 whitespace-pre-wrap">{prompt.prompt}</p>
              <p className="text-gray-500">{prompt.useWhen}</p>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
