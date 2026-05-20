import { useMemo, useState } from "react";
import EmptyState from "../components/EmptyState.jsx";
import EvolutionCard from "../components/EvolutionCard.jsx";
import { evolutions } from "../data/evolutions.js";

const filters = ["All", "Base Game", "DLC", "Evolution", "Union", "Gift", "Morph"];

const searchableText = (evolution) =>
  [
    evolution.weapon.name,
    evolution.passive?.name,
    ...evolution.extraRequirements.map((requirement) => requirement.name),
    evolution.result.name,
    evolution.requirement,
    evolution.category,
    evolution.dlc,
    evolution.notes,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

const matchesFilter = (evolution, filter) => {
  if (filter === "All") {
    return true;
  }

  if (filter === "Base Game") {
    return evolution.dlc === "Base Game";
  }

  if (filter === "DLC") {
    return evolution.dlc !== "Base Game";
  }

  return evolution.category === filter;
};

function EvolutionsPage({ searchTerm }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const query = searchTerm.trim().toLowerCase();
  const filteredEvolutions = useMemo(
    () =>
      evolutions.filter((evolution) => {
        const passesSearch = query
          ? searchableText(evolution).includes(query)
          : true;

        return passesSearch && matchesFilter(evolution, activeFilter);
      }),
    [activeFilter, query],
  );

  const resultLabel =
    filteredEvolutions.length === 1
      ? "1 result"
      : `${filteredEvolutions.length} results`;

  return (
    <section className="space-y-4" aria-label="Evolution combinations">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-black text-stone-50">Evolutions</h2>
          <p className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-sm font-bold text-stone-300">
            {resultLabel}
          </p>
        </div>

        <div
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1"
          aria-label="Evolution filters"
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

      {filteredEvolutions.length === 0 ? (
        <EmptyState
          title="No evolutions found"
          message="Try a different search term or switch back to the All filter."
        />
      ) : (
        filteredEvolutions.map((evolution) => (
          <EvolutionCard key={evolution.id} evolution={evolution} />
        ))
      )}
    </section>
  );
}

export default EvolutionsPage;
