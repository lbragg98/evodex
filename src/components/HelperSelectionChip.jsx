import IconBox from "./IconBox.jsx";

function HelperSelectionChip({ item, isSelected, onToggle }) {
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
      <span className="min-w-0 flex-1">
        <span className="block break-words text-sm font-black leading-tight text-stone-100">
          {item.name}
        </span>
        <span className="mt-1 block text-xs font-bold text-stone-500">
          {item.type}
        </span>
      </span>
    </button>
  );
}

export default HelperSelectionChip;
