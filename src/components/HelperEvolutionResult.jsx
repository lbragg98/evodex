import { CircleEqual, Plus } from "lucide-react";
import IconBox from "./IconBox.jsx";

function ComboPart({ item, label, emphasized = false }) {
  return (
    <div className="flex min-w-20 flex-col items-center gap-2 text-center">
      <IconBox name={item.name} src={item.icon} />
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

function HelperEvolutionResult({ evolution, missingItems = [], status = "possible" }) {
  const requirements = [
    evolution.passive,
    ...(evolution.extraRequirements ?? []),
  ].filter(Boolean);
  const isReady = status === "ready";

  return (
    <article
      className={`rounded-3xl border p-4 shadow-glow ${
        isReady
          ? "border-gold/40 bg-gold/10"
          : "border-white/10 bg-stone-950/70"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-blood-600/20 px-3 py-1 text-xs font-bold text-blood-500">
            {evolution.category}
          </span>
          <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-bold text-gold">
            {evolution.dlc}
          </span>
        </div>
        {isReady && (
          <span className="rounded-full bg-gold px-3 py-1 text-xs font-black text-crypt-950">
            Ready
          </span>
        )}
      </div>

      <div className="mt-4 flex items-start gap-2 overflow-x-auto pb-1">
        <ComboPart item={evolution.weapon} label="Weapon" />
        {requirements.map((requirement) => (
          <div
            key={`${requirement.type ?? "Passive"}-${requirement.name}`}
            className="flex items-start gap-2"
          >
            <Plus className="mt-4 h-5 w-5 shrink-0 text-stone-500" aria-label="plus" />
            <ComboPart item={requirement} label={requirement.type ?? "Passive"} />
          </div>
        ))}
        <CircleEqual className="mt-4 h-5 w-5 shrink-0 text-stone-500" aria-label="equals" />
        <ComboPart item={evolution.result} label="Result" emphasized />
      </div>

      {missingItems.length > 0 && (
        <p className="mt-4 rounded-2xl bg-white/[0.06] px-4 py-3 text-sm font-black leading-6 text-gold">
          Missing: {missingItems.map((item) => item.name).join(", ")}
        </p>
      )}

      <p className="mt-3 text-sm leading-6 text-stone-300">
        {evolution.requirement}
      </p>
    </article>
  );
}

export default HelperEvolutionResult;
