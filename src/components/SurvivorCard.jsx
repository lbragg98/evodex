import { useState } from "react";
import { ChevronDown, Swords } from "lucide-react";
import IconBox from "./IconBox.jsx";

function SurvivorCard({ survivor }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setIsExpanded((current) => !current)}
      className="w-full rounded-3xl border border-white/10 bg-stone-950/70 p-4 text-left shadow-glow transition hover:border-blood-500/60 hover:bg-stone-950 focus:outline-none focus:ring-4 focus:ring-blood-500/20"
      aria-expanded={isExpanded}
      aria-label={`${survivor.name} ${survivor.type} survivor`}
    >
      <div className="flex items-center gap-4">
        <IconBox name={survivor.name} src={survivor.icon} size="lg" />

        <div className="min-w-0 flex-1">
          <h2 className="break-words text-xl font-black leading-tight text-stone-50">
            {survivor.name}
          </h2>
          <div className="mt-2 flex items-start gap-2 text-sm font-bold text-stone-300">
            <Swords className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <span className="break-words">
              {survivor.startingWeapons.map((weapon) => weapon.name).join(", ")}
            </span>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            <span className="rounded-full bg-blood-600/20 px-3 py-1 text-xs font-bold text-blood-500">
              {survivor.type}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-center gap-1 text-stone-400">
          <ChevronDown
            className={`h-5 w-5 transition ${isExpanded ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
          <span className="text-[0.68rem] font-bold">
            {isExpanded ? "Hide" : "Details"}
          </span>
        </div>
      </div>

      {isExpanded && (
        <div className="mt-5 space-y-4 rounded-2xl bg-white/[0.05] p-4">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-bold text-gold">
              {survivor.dlc}
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-bold text-stone-300">
              {survivor.cost}
            </span>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-stone-500">
              Unlock
            </p>
            <p className="mt-1 text-sm leading-6 text-stone-200">
              {survivor.unlock}
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-stone-500">
              Notes
            </p>
            <p className="mt-1 text-sm leading-6 text-stone-300">
              {survivor.notes || "No extra notes."}
            </p>
          </div>
        </div>
      )}
    </button>
  );
}

export default SurvivorCard;
