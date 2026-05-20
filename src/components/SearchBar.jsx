import { Search } from "lucide-react";

function SearchBar({ value, onChange }) {
  return (
    <label className="relative block">
      <span className="sr-only">Search evolutions</span>
      <Search
        className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400"
        aria-hidden="true"
      />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search weapons, passives, unlocks..."
        className="h-[52px] w-full rounded-2xl border border-white/10 bg-white/[0.07] py-4 pl-12 pr-4 text-base text-stone-100 outline-none placeholder:text-stone-500 focus:border-blood-500 focus:bg-white/[0.1] focus:ring-4 focus:ring-blood-500/15"
      />
    </label>
  );
}

export default SearchBar;
