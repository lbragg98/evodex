import { useState } from "react";
import { ChevronDown, CircleEqual, Plus } from "lucide-react";
import IconBox from "./IconBox.jsx";

function EvolutionPart({ item, label, emphasized = false }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center gap-2 text-center">
      <IconBox name={item.name} src={item.icon} size={emphasized ? "lg" : "md"} />
      <div className="min-w-0">
        <p className="text-[0.68rem] font-bold uppercase tracking-wide text-stone-500">
          {label}
        </p>
        <p
          className={`mt-0.5 break-words text-sm font-black leading-tight ${
            emphasized ? "text-gold" : "text-stone-100"
          }`}
        >
          {item.name}
        </p>
      </div>
    </div>
  );
}

function EvolutionCard({ evolution }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const requirements = [
    evolution.passive,
    ...evolution.extraRequirements,
  ].filter(Boolean);
  const comboParts = [evolution.weapon, ...requirements];
  const labelParts = comboParts.map((part) => part.name).join(" plus ");

  return (
    <button
      type="button"
      onClick={() => setIsExpanded((current) => !current)}
      className="w-full rounded-3xl border border-white/10 bg-stone-950/70 p-4 text-left shadow-glow transition hover:border-blood-500/60 hover:bg-stone-950 focus:outline-none focus:ring-4 focus:ring-blood-500/20"
      aria-label={`${labelParts} equals ${evolution.result.name}`}
      aria-expanded={isExpanded}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-bold text-gold">
          {evolution.dlc}
        </span>
        <span className="flex items-center gap-1 text-xs font-bold text-stone-400">
          {isExpanded ? "Hide details" : "Tap for details"}
          <ChevronDown
            className={`h-4 w-4 transition ${isExpanded ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </span>
      </div>

      <div className="mt-5 flex items-start gap-2 overflow-x-auto pb-1">
        <EvolutionPart item={evolution.weapon} label="Weapon" />
        {requirements.map((requirement) => (
          <div
            key={`${requirement.type ?? "Passive"}-${requirement.name}`}
            className="flex items-start gap-2"
          >
            <Plus className="mt-4 h-5 w-5 shrink-0 text-stone-500" aria-label="plus" />
            <EvolutionPart item={requirement} label={requirement.type ?? "Passive"} />
          </div>
        ))}
        <CircleEqual className="mt-4 h-5 w-5 shrink-0 text-stone-500" aria-label="equals" />
        <EvolutionPart item={evolution.result} label="Result" emphasized />
      </div>

      {isExpanded && (
        <div className="mt-5 space-y-3 rounded-2xl bg-white/[0.05] p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-bold uppercase tracking-wide text-stone-500">
              Category
            </p>
            <p className="rounded-full bg-blood-600/20 px-3 py-1 text-xs font-bold text-blood-500">
              {evolution.category}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-stone-500">
              Requirement
            </p>
            <p className="mt-1 text-sm leading-6 text-stone-200">
              {evolution.requirement}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-stone-500">
              Notes
            </p>
            <p className="mt-1 text-sm leading-6 text-stone-300">
              {evolution.notes || "No extra notes."}
            </p>
          </div>
        </div>
      )}
    </button>
  );
}

export default EvolutionCard;
