import { useMemo, useState } from "react";
import EmptyState from "../components/EmptyState.jsx";
import ItemCard from "../components/ItemCard.jsx";
import { items } from "../data/items.js";

const filters = ["All", "Weapons", "Passives", "Relics", "Pickups", "Base Game", "DLC"];

const typeByFilter = {
  Weapons: "Weapon",
  Passives: "Passive",
  Relics: "Relic",
  Pickups: "Pickup",
};

const searchableText = (item) =>
  [
    item.name,
    item.type,
    item.description,
    item.unlock,
    item.generalInformation,
    item.usedFor.join(" "),
    item.belongsTo.join(" "),
    item.soldBy,
    item.dlc,
    item.notes,
  ]
    .join(" ")
    .toLowerCase();

const matchesFilter = (item, filter) => {
  if (filter === "All") {
    return true;
  }

  if (filter === "Base Game") {
    return item.dlc === "Base Game";
  }

  if (filter === "DLC") {
    return item.dlc !== "Base Game";
  }

  return item.type === typeByFilter[filter];
};

function ItemsPage({ searchTerm }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const query = searchTerm.trim().toLowerCase();

  const filteredItems = useMemo(
    () =>
      items.filter((item) => {
        const passesSearch = query ? searchableText(item).includes(query) : true;

        return passesSearch && matchesFilter(item, activeFilter);
      }),
    [activeFilter, query],
  );

  const resultLabel =
    filteredItems.length === 1 ? "1 entry" : `${filteredItems.length} entries`;

  return (
    <section className="space-y-4" aria-label="Items">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-black text-stone-50">Weapons</h2>
          <p className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-sm font-bold text-stone-300">
            {resultLabel}
          </p>
        </div>

        <div
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1"
          aria-label="Item filters"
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

      {filteredItems.length === 0 ? (
        <EmptyState
          title="No items found"
          message="Try a different search term or switch back to the All filter."
        />
      ) : (
        filteredItems.map((item) => <ItemCard key={item.id} item={item} />)
      )}
    </section>
  );
}

export default ItemsPage;
