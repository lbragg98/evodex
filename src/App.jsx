import { useMemo, useState } from "react";
import BottomNav from "./components/BottomNav.jsx";
import SearchBar from "./components/SearchBar.jsx";
import EvolutionsPage from "./pages/EvolutionsPage.jsx";
import HelperPage from "./pages/HelperPage.jsx";
import ItemsPage from "./pages/ItemsPage.jsx";
import SurvivorsPage from "./pages/SurvivorsPage.jsx";

const pageByTab = {
  evolutions: EvolutionsPage,
  weapons: ItemsPage,
  helper: HelperPage,
  survivors: SurvivorsPage,
};

function App() {
  const [activeTab, setActiveTab] = useState("evolutions");
  const [searchTerm, setSearchTerm] = useState("");
  const ActivePage = useMemo(() => pageByTab[activeTab], [activeTab]);

  return (
    <div className="mx-auto min-h-screen max-w-[430px] bg-crypt-950/65 shadow-2xl shadow-black/60">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-crypt-950/90 px-4 pb-4 pt-5 backdrop-blur">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-blood-500">
              Vampire Survivors
            </p>
            <h1 className="mt-1 text-3xl font-black text-stone-50">EvoDex</h1>
          </div>
          <div className="rounded-2xl border border-gold/30 bg-gold/10 px-3 py-2 text-center">
            <p className="text-xs font-bold uppercase text-gold">Beta</p>
          </div>
        </div>
        <div className="mt-4">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
        </div>
      </header>

      <main className="px-4 pb-28 pt-4">
        <ActivePage searchTerm={searchTerm} />
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export default App;
