import { useMemo, useState } from "react";
import { CircleEqual, Plus, RotateCcw } from "lucide-react";
import IconBox from "../components/IconBox.jsx";
import { evolutions } from "../data/evolutions.js";

const uniqueByName = (entries) =>
  Array.from(new Map(entries.map((entry) => [entry.name, entry])).values()).sort(
    (a, b) => a.name.localeCompare(b.name),
  );

function SelectableChip({ item, isSelected, onToggle }) {
  return (
    <button
      type="button"
      onClick={() => onToggle(item.name)}
      className={`flex min-h-16 items-center gap-3 rounded-2xl border p-3 text-left transition focus:outline-none focus:ring-4 focus:ring-blood-500/20 ${
        isSelected
          ? "border-blood-500 bg-blood-600/25 shadow-glow"
          : "border-white/10 bg-white/[0.05] hover:bg-white/[0.09]"
      }`}
      aria-pressed={isSelected}
    >
      <IconBox name={item.name} src={item.icon} />
      <span
        className={`min-w-0 break-words text-sm font-black leading-tight ${
          isSelected ? "text-white" : "text-stone-200"
        }`}
      >
        {item.name}
      </span>
    </button>
  );
}

function SelectionSection({ title, items, selectedItems, onToggle }) {
  return (
    <section className="space-y-3" aria-label={title}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-black text-stone-50">{title}</h2>
        <p className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-sm font-bold text-stone-300">
          {selectedItems.size} selected
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {items.map((item) => (
          <SelectableChip
            key={item.name}
            item={item}
            isSelected={selectedItems.has(item.name)}
            onToggle={onToggle}
          />
        ))}
      </div>
    </section>
  );
}

function PlannerResult({ evolution, missingText }) {
  const requirements = [
    evolution.passive,
    ...evolution.extraRequirements,
  ].filter(Boolean);

  return (
    <article className="rounded-3xl border border-white/10 bg-stone-950/70 p-4 shadow-glow">
      <div className="flex items-start gap-2 overflow-x-auto pb-1">
        <ResultPart item={evolution.weapon} label="Weapon" />
        {requirements.map((requirement) => (
          <div
            key={`${requirement.type ?? "Passive"}-${requirement.name}`}
            className="flex items-start gap-2"
          >
            <Plus className="mt-4 h-5 w-5 shrink-0 text-stone-500" aria-label="plus" />
            <ResultPart item={requirement} label={requirement.type ?? "Passive"} />
          </div>
        ))}
        <CircleEqual className="mt-4 h-5 w-5 shrink-0 text-stone-500" aria-label="equals" />
        <ResultPart item={evolution.result} label="Result" emphasized />
      </div>

      {missingText && (
        <p className="mt-4 rounded-2xl bg-white/[0.05] px-4 py-3 text-sm font-bold leading-6 text-gold">
          {missingText}
        </p>
      )}
    </article>
  );
}

function ResultPart({ item, label, emphasized = false }) {
  return (
    <div className="flex min-w-0 flex-col items-center gap-2 text-center">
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

function ResultSection({ title, count, emptyText, children }) {
  return (
    <section className="space-y-3" aria-label={title}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-black text-stone-50">{title}</h2>
        <p className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-sm font-bold text-stone-300">
          {count}
        </p>
      </div>
      {count > 0 ? (
        <div className="space-y-3">{children}</div>
      ) : (
        <p className="rounded-3xl border border-dashed border-white/15 bg-white/[0.04] px-4 py-5 text-sm leading-6 text-stone-400">
          {emptyText}
        </p>
      )}
    </section>
  );
}

function GuidePage() {
  const [selectedWeapons, setSelectedWeapons] = useState(() => new Set());
  const [selectedPassives, setSelectedPassives] = useState(() => new Set());

  const weapons = useMemo(
    () => uniqueByName(evolutions.map((evolution) => evolution.weapon)),
    [],
  );
  const passives = useMemo(
    () =>
      uniqueByName(evolutions.map((evolution) => evolution.passive).filter(Boolean)),
    [],
  );

  const readyEvolutions = useMemo(
    () =>
      evolutions.filter(
        (evolution) =>
          selectedWeapons.has(evolution.weapon.name) &&
          evolution.passive &&
          selectedPassives.has(evolution.passive.name),
      ),
    [selectedPassives, selectedWeapons],
  );

  const missingPassives = useMemo(
    () =>
      evolutions.filter(
        (evolution) =>
          selectedWeapons.has(evolution.weapon.name) &&
          evolution.passive &&
          !selectedPassives.has(evolution.passive.name),
      ),
    [selectedPassives, selectedWeapons],
  );

  const missingWeapons = useMemo(
    () =>
      evolutions.filter(
        (evolution) =>
          evolution.passive &&
          selectedPassives.has(evolution.passive.name) &&
          !selectedWeapons.has(evolution.weapon.name),
      ),
    [selectedPassives, selectedWeapons],
  );

  const hasSelections = selectedWeapons.size > 0 || selectedPassives.size > 0;

  const toggleSelection = (setter) => (name) => {
    setter((current) => {
      const next = new Set(current);

      if (next.has(name)) {
        next.delete(name);
      } else {
        next.add(name);
      }

      return next;
    });
  };

  const clearSelections = () => {
    setSelectedWeapons(new Set());
    setSelectedPassives(new Set());
  };

  return (
    <div className="space-y-6" aria-label="Build planner">
      <section className="sticky top-[137px] z-[5] rounded-3xl border border-white/10 bg-crypt-950/95 p-4 shadow-glow backdrop-blur">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-black text-stone-50">Build Planner</h2>
            <p className="mt-1 text-sm leading-5 text-stone-400">
              Select what you have to see what can evolve.
            </p>
          </div>
          <button
            type="button"
            onClick={clearSelections}
            disabled={!hasSelections}
            className="flex min-h-12 shrink-0 items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.06] px-4 text-sm font-bold text-stone-200 transition enabled:hover:bg-blood-600 enabled:hover:text-white disabled:cursor-not-allowed disabled:opacity-45"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Clear
          </button>
        </div>
      </section>

      <SelectionSection
        title="Weapons"
        items={weapons}
        selectedItems={selectedWeapons}
        onToggle={toggleSelection(setSelectedWeapons)}
      />

      <SelectionSection
        title="Passive Items"
        items={passives}
        selectedItems={selectedPassives}
        onToggle={toggleSelection(setSelectedPassives)}
      />

      <ResultSection
        title="Ready Evolutions"
        count={readyEvolutions.length}
        emptyText="Select matching weapons and passives to see ready evolutions."
      >
        {readyEvolutions.map((evolution) => (
          <PlannerResult key={evolution.id} evolution={evolution} />
        ))}
      </ResultSection>

      <ResultSection
        title="Missing Passive"
        count={missingPassives.length}
        emptyText="Select a weapon to see which passive item it still needs."
      >
        {missingPassives.map((evolution) => (
          <PlannerResult
            key={evolution.id}
            evolution={evolution}
            missingText={`Missing passive: ${evolution.passive.name}`}
          />
        ))}
      </ResultSection>

      <ResultSection
        title="Missing Weapon"
        count={missingWeapons.length}
        emptyText="Select a passive item to see which weapon it supports."
      >
        {missingWeapons.map((evolution) => (
          <PlannerResult
            key={evolution.id}
            evolution={evolution}
            missingText={`Missing weapon: ${evolution.weapon.name}`}
          />
        ))}
      </ResultSection>
    </div>
  );
}

export default GuidePage;
