import { BookOpen, SearchCheck, ScrollText, Sparkles } from "lucide-react";

const tabs = [
  { id: "evolutions", label: "Evolutions", icon: Sparkles },
  { id: "weapons", label: "Weapons", icon: ScrollText },
  { id: "helper", label: "Helper", icon: SearchCheck },
  { id: "survivors", label: "Survivors", icon: BookOpen },
];

function BottomNav({ activeTab, onTabChange }) {
  return (
    <nav className="fixed bottom-0 left-1/2 z-20 w-full max-w-[430px] -translate-x-1/2 border-t border-white/10 bg-crypt-950/95 px-3 pb-3 pt-2 backdrop-blur">
      <div className="grid grid-cols-4 gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`flex min-h-16 flex-col items-center justify-center gap-1 rounded-2xl px-1 text-xs font-semibold transition ${
                isActive
                  ? "bg-blood-600 text-white shadow-glow"
                  : "text-stone-400 hover:bg-white/[0.06] hover:text-stone-100"
              }`}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default BottomNav;
