import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import EmptyState from "../components/EmptyState.jsx";
import HelperEvolutionResult from "../components/HelperEvolutionResult.jsx";
import HelperSelectionChip from "../components/HelperSelectionChip.jsx";
import { evolutions } from "../data/evolutions.js";

const keyForName = (name) => name.trim().toLowerCase();

const getRequiredItems = (evolution) =>
  [
    { ...evolution.weapon, type: "Weapon" },
    evolution.passive ? { ...evolution.passive, type: "Passive" } : null,
    ...(evolution.extraRequirements ?? []).map((item) => ({
      ...item,
      type: item.type ?? "Requirement",
    })),
  ].filter(Boolean);

function buildSelectableItems() {
  const byName = new Map();

  evolutions.forEach((evolution) => {
    getRequiredItems(evolution).forEach((item) => {
      const key = keyForName(item.name);

      if (!byName.has(key)) {
        byName.set(key, item);
      }
    });
  });

  return Array.from(byName.values()).sort((a, b) =>
    a.name.localeCompare(b.name),
  );
}

function sortByResultName(a, b) {
  return a.evolution.result.name.localeCompare(b.evolution.result.name);
}

function HelperPage() {
  const [itemSearch, setItemSearch] = useState("");
  const [selectedItems, setSelectedItems] = useState(() => new Set());

  const selectableItems = useMemo(() => buildSelectableItems(), []);
  const filteredItems = useMemo(() => {
    const query = itemSearch.trim().toLowerCase();

    if (!query) {
      return selectableItems;
    }

    return selectableItems.filter((item) =>
      [item.name, item.type].join(" ").toLowerCase().includes(query),
    );
  }, [itemSearch, selectableItems]);

  const matchedGroups = useMemo(() => {
    const groups = {
      ready: [],
      oneMissing: [],
      possibleLater: [],
    };

    if (selectedItems.size === 0) {
      return groups;
    }

    evolutions.forEach((evolution) => {
      const requiredItems = getRequiredItems(evolution);
      const missingItems = requiredItems.filter(
        (item) => !selectedItems.has(keyForName(item.name)),
      );
      const selectedCount = requiredItems.length - missingItems.length;

      if (missingItems.length === 0) {
        groups.ready.push({ evolution, missingItems, status: "ready" });
      } else if (missingItems.length === 1 && selectedCount > 0) {
        groups.oneMissing.push({ evolution, missingItems, status: "oneMissing" });
      } else if (selectedCount > 0) {
        groups.possibleLater.push({
          evolution,
          missingItems,
          status: "possibleLater",
        });
      }
    });

    groups.ready.sort(sortByResultName);
    groups.oneMissing.sort(sortByResultName);
    groups.possibleLater.sort(sortByResultName);

    return groups;
  }, [selectedItems]);

  const selectedCount = selectedItems.size;
  const hasAnyMatches =
    matchedGroups.ready.length > 0 ||
    matchedGroups.oneMissing.length > 0 ||
    matchedGroups.possibleLater.length > 0;

  const toggleItem = (name) => {
    const key = keyForName(name);

    setSelectedItems((current) => {
      const next = new Set(current);

      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }

      return next;
    });
  };

  return (
    <div className="space-y-5" aria-label="Evolution helper">
      <section className="space-y-3 rounded-3xl border border-white/10 bg-stone-950/70 p-4 shadow-glow">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-black text-stone-50">Helper</h2>
            <p className="mt-1 text-sm leading-5 text-stone-400">
              Pick equipped items to find evolution paths.
            </p>
          </div>
          <p className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-sm font-bold text-stone-300">
            {selectedCount} selected
          </p>
        </div>

        <label className="relative block">
          <span className="sr-only">Search equipped weapons or items</span>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400"
            aria-hidden="true"
          />
          <input
            value={itemSearch}
            onChange={(event) => setItemSearch(event.target.value)}
            placeholder="Search equipped weapons or items..."
            className="h-[52px] w-full rounded-2xl border border-white/10 bg-white/[0.07] py-4 pl-12 pr-4 text-base text-stone-100 outline-none placeholder:text-stone-500 focus:border-blood-500 focus:bg-white/[0.1] focus:ring-4 focus:ring-blood-500/15"
          />
        </label>

        <button
          type="button"
          onClick={() => setSelectedItems(new Set())}
          disabled={selectedCount === 0}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.06] px-4 text-sm font-bold text-stone-200 transition enabled:hover:bg-blood-600 enabled:hover:text-white disabled:cursor-not-allowed disabled:opacity-45"
        >
          <X className="h-4 w-4" aria-hidden="true" />
          Clear All
        </button>
      </section>

      {selectedCount === 0 ? (
        <EmptyState
          title="Choose your equipped items"
          message="Select the weapons and passives you have equipped to see what evolutions you can make."
        />
      ) : hasAnyMatches ? (
        <div className="space-y-5">
          <ResultSection title="Ready to evolve" items={matchedGroups.ready} />
          <ResultSection title="One item missing" items={matchedGroups.oneMissing} />
          <ResultSection title="Possible later" items={matchedGroups.possibleLater} />
        </div>
      ) : (
        <EmptyState
          title="No matching evolutions yet"
          message="Try selecting another weapon, passive, or requirement item."
        />
      )}

      <section className="space-y-3" aria-label="Selectable equipped items">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-black text-stone-50">Equipped Items</h2>
          <p className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-sm font-bold text-stone-300">
            {filteredItems.length}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {filteredItems.map((item) => (
            <HelperSelectionChip
              key={keyForName(item.name)}
              item={item}
              isSelected={selectedItems.has(keyForName(item.name))}
              onToggle={toggleItem}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

function ResultSection({ title, items }) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="space-y-3" aria-label={title}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-black text-stone-50">{title}</h2>
        <p className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-sm font-bold text-stone-300">
          {items.length}
        </p>
      </div>
      <div className="space-y-3">
        {items.map(({ evolution, missingItems, status }) => (
          <HelperEvolutionResult
            key={evolution.id}
            evolution={evolution}
            missingItems={missingItems}
            status={status}
          />
        ))}
      </div>
    </section>
  );
}

export default HelperPage;
