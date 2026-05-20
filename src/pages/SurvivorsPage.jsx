import { useMemo, useState } from "react";
import EmptyState from "../components/EmptyState.jsx";
import SurvivorCard from "../components/SurvivorCard.jsx";
import { survivors } from "../data/survivors.js";

const filters = [
  "All",
  "Base",
  "Secret",
  "DLC",
  "Base Game",
  "Legacy of the Moonspell",
  "Tides of the Foscari",
  "Emergency Meeting",
  "Operation Guns",
  "Ode to Castlevania",
  "Emerald Diorama",
  "Ante Chamber",
];

const searchableText = (survivor) =>
  [
    survivor.name,
    ...survivor.startingWeapons.map((weapon) => weapon.name),
    survivor.unlock,
    survivor.cost,
    survivor.type,
    survivor.dlc,
    survivor.notes,
  ]
    .join(" ")
    .toLowerCase();

const matchesFilter = (survivor, filter) => {
  if (filter === "All") {
    return true;
  }

  if (filter === "Base Game") {
    return survivor.dlc === "Base Game";
  }

  if (filter === "DLC") {
    return survivor.type === "DLC" || survivor.dlc !== "Base Game";
  }

  return survivor.type === filter || survivor.dlc === filter;
};

function SurvivorsPage({ searchTerm }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const query = searchTerm.trim().toLowerCase();

  const filteredSurvivors = useMemo(
    () =>
      survivors.filter((survivor) => {
        const passesSearch = query
          ? searchableText(survivor).includes(query)
          : true;

        return passesSearch && matchesFilter(survivor, activeFilter);
      }),
    [activeFilter, query],
  );

  const resultLabel =
    filteredSurvivors.length === 1
      ? "1 survivor"
      : `${filteredSurvivors.length} survivors`;

  return (
    <section className="space-y-4" aria-label="Survivors">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-black text-stone-50">Survivors</h2>
          <p className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-sm font-bold text-stone-300">
            {resultLabel}
          </p>
        </div>

        <div
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1"
          aria-label="Survivor filters"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition ${
                  isActive
                    ? "border-blood-500 bg-blood-600 text-white shadow-glow"
                    : "border-white/10 bg-white/[0.06] text-stone-300 hover:bg-white/[0.1]"
                }`}
                aria-pressed={isActive}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {filteredSurvivors.length === 0 ? (
        <EmptyState
          title="No survivors found"
          message="Try a different search term or switch back to the All filter."
        />
      ) : (
        filteredSurvivors.map((survivor) => (
          <SurvivorCard key={survivor.id} survivor={survivor} />
        ))
      )}
    </section>
  );
}

export default SurvivorsPage;
