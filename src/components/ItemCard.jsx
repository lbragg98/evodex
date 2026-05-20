import { useState } from "react";
import { ChevronDown } from "lucide-react";
import IconBox from "./IconBox.jsx";

function ItemCard({ item }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setIsExpanded((current) => !current)}
      className="w-full rounded-3xl border border-white/10 bg-stone-950/70 p-4 text-left shadow-glow transition hover:border-blood-500/60 hover:bg-stone-950 focus:outline-none focus:ring-4 focus:ring-blood-500/20"
      aria-expanded={isExpanded}
      aria-label={`${item.name} ${item.type}`}
    >
      <div className="flex items-center gap-4">
        <IconBox name={item.name} src={item.icon} size="lg" />

        <div className="min-w-0 flex-1">
          <h2 className="break-words text-xl font-black leading-tight text-stone-50">
            {item.name}
          </h2>
          <div className="mt-2 flex flex-wrap gap-2">
            <span className="rounded-full bg-blood-600/20 px-3 py-1 text-xs font-bold text-blood-500">
              {item.type}
            </span>
            <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-bold text-gold">
              {item.dlc}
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
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-stone-500">
              Description
            </p>
            <p className="mt-1 text-sm leading-6 text-stone-200">
              {item.description}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <StatPill label="Damage" value={item.baseDamage} />
            <StatPill label="Max" value={item.maxLevel} />
            <StatPill label="Rarity" value={item.rarity} />
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-stone-500">
              General
            </p>
            <p className="mt-1 text-sm leading-6 text-stone-200">
              {item.generalInformation}
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-stone-500">
              Unlock
            </p>
            <p className="mt-1 text-sm leading-6 text-stone-200">{item.unlock}</p>
          </div>

          {item.usedFor.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-stone-500">
                Used for
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {item.usedFor.map((use) => (
                  <span
                    key={use}
                    className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-sm font-bold text-stone-200"
                  >
                    {use}
                  </span>
                ))}
              </div>
            </div>
          )}

          {item.belongsTo.length > 0 && (
            <ChipGroup label="Belongs to" values={item.belongsTo} />
          )}

          {(item.soldBy || item.adventureUnlockCost) && (
            <div className="grid grid-cols-2 gap-2">
              <StatPill label="Sold by" value={item.soldBy || "None"} />
              <StatPill label="Adventure" value={item.adventureUnlockCost || "N/A"} />
            </div>
          )}

          {item.notes && (
            <p className="rounded-2xl bg-white/[0.05] px-4 py-3 text-sm leading-6 text-stone-400">
              {item.notes}
            </p>
          )}
        </div>
      )}
    </button>
  );
}

function StatPill({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.05] px-3 py-2">
      <p className="text-[0.68rem] font-bold uppercase tracking-wide text-stone-500">
        {label}
      </p>
      <p className="mt-1 break-words text-sm font-black text-stone-100">{value}</p>
    </div>
  );
}

function ChipGroup({ label, values }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wide text-stone-500">
        {label}
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {values.map((value) => (
          <span
            key={value}
            className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-sm font-bold text-stone-200"
          >
            {value}
          </span>
        ))}
      </div>
    </div>
  );
}

export default ItemCard;
