"use client";

import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, X } from "lucide-react";
import Image from "next/image";
import type { EventTab, Stats } from "@/lib/types";
import TabNavigation from "./TabNavigation";
import SearchBar from "./SearchBar";
import StartupCard from "./StartupCard";
import StatsSection from "./StatsSection";

interface PitchClientProps {
  tabs: EventTab[];
  stats: Stats;
}

export default function PitchClient({ tabs, stats }: PitchClientProps) {
  const [activeTab, setActiveTab] = useState<string>(tabs[0]?.key ?? "");
  const [searchQuery, setSearchQuery] = useState("");
  const [showStats, setShowStats] = useState(false);
  const [prevTab, setPrevTab] = useState<string>("");
  const [activeSector, setActiveSector] = useState<string | null>(null);

  const handleTabChange = useCallback(
    (key: string) => {
      setPrevTab(activeTab);
      setActiveTab(key);
      setSearchQuery("");
      setActiveSector(null);
    },
    [activeTab]
  );

  const handleSectorClick = useCallback((sector: string) => {
    setActiveSector((prev) => (prev === sector ? null : sector));
    setSearchQuery("");
  }, []);

  const isSearching = searchQuery.trim().length > 0;
  const isSectorFiltering = !isSearching && activeSector !== null;

  const filteredStartups = useMemo(() => {
    if (isSearching) {
      const q = searchQuery.toLowerCase();
      return tabs.flatMap((t) =>
        t.startups.filter(
          (s) =>
            s.girişim_adı.toLowerCase().includes(q) ||
            s.sektör.toLowerCase().includes(q) ||
            s.açıklama?.toLowerCase().includes(q)
        )
      );
    }
    if (isSectorFiltering) {
      return tabs.flatMap((t) =>
        t.startups.filter((s) => s.sektör === activeSector)
      );
    }
    const tab = tabs.find((t) => t.key === activeTab);
    return tab?.startups ?? [];
  }, [isSearching, isSectorFiltering, searchQuery, activeSector, tabs, activeTab]);

  const activeTabData = tabs.find((t) => t.key === activeTab);
  const direction =
    tabs.findIndex((t) => t.key === activeTab) >
    tabs.findIndex((t) => t.key === prevTab)
      ? 1
      : -1;

  const showTabs = !isSearching && !isSectorFiltering;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Logo + Title */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0">
                <Image
                  src="/logo.png"
                  alt="Geometry Venture Development"
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">
                Pitch Challenge
              </h1>
            </div>

            {/* Search bar */}
            <div className="flex-1 sm:max-w-md">
              <SearchBar
                value={searchQuery}
                onChange={(v) => {
                  setSearchQuery(v);
                  if (v) setActiveSector(null);
                }}
                resultCount={isSearching ? filteredStartups.length : undefined}
              />
            </div>
          </div>

          {/* Stats toggle */}
          <button
            onClick={() => setShowStats((v) => !v)}
            className="mt-4 flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-700 transition-colors"
          >
            {showStats ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            <span>{showStats ? "İstatistikleri Gizle" : "İstatistikleri Göster"}</span>
            <span className="ml-1 text-gray-300">•</span>
            <span>{stats.toplam_uniq_girişim} uniq startup • 9 etkinlik</span>
          </button>
        </div>
      </header>

      {/* Stats Panel */}
      <AnimatePresence initial={false}>
        {showStats && (
          <motion.div
            key="stats"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <StatsSection stats={stats} onSectorClick={handleSectorClick} activeSector={activeSector} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tab Navigation */}
      {showTabs && (
        <TabNavigation
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      )}

      {/* Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Sector filter banner */}
        {isSectorFiltering && (
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
                {activeSector}
              </h2>
              <p className="text-sm text-gray-400 mt-1">
                {filteredStartups.length} startup bu sektörde yer aldı — tüm etkinlikler
              </p>
            </div>
            <button
              onClick={() => setActiveSector(null)}
              className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors"
            >
              <X size={13} />
              Filtreyi Kaldır
            </button>
          </div>
        )}

        {isSearching ? (
          <SearchResults
            filteredStartups={filteredStartups}
            searchQuery={searchQuery}
            tabs={tabs}
          />
        ) : isSectorFiltering ? (
          <SectorResults filteredStartups={filteredStartups} tabs={tabs} />
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: direction * 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {/* Tab header */}
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
                  {activeTabData?.label}
                </h2>
                <p className="text-sm text-gray-400 mt-1">
                  {activeTabData?.count} startup bu etkinlikte sunum yaptı
                </p>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 items-stretch">
                {filteredStartups.map((startup, i) => (
                  <motion.div
                    key={`${startup.etkinlik}-${startup.no}`}
                    className="h-full"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: Math.min(i * 0.02, 0.4) }}
                  >
                    <StartupCard startup={startup} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-gray-400">
          Pitch Challenge — {stats.toplam_uniq_girişim} Uniq Startup • 9 Etkinlik • Mart 2022 – Eylül 2025
        </div>
      </footer>
    </div>
  );
}

// ── Search Results ─────────────────────────────────────────────
import type { Startup } from "@/lib/types";

function SearchResults({
  filteredStartups,
  searchQuery,
  tabs,
}: {
  filteredStartups: Startup[];
  searchQuery: string;
  tabs: EventTab[];
}) {
  const grouped = useMemo(() => {
    const map = new Map<string, Startup[]>();
    for (const s of filteredStartups) {
      if (!map.has(s.etkinlik)) map.set(s.etkinlik, []);
      map.get(s.etkinlik)!.push(s);
    }
    const result: Array<{ tab: EventTab; startups: Startup[] }> = [];
    for (const tab of tabs) {
      const list = map.get(tab.key);
      if (list && list.length > 0) result.push({ tab, startups: list });
    }
    return result;
  }, [filteredStartups, tabs]);

  if (filteredStartups.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <p className="text-4xl mb-4">🔍</p>
        <p className="text-lg font-semibold text-gray-700">Sonuç bulunamadı</p>
        <p className="text-sm text-gray-400 mt-1">
          &quot;{searchQuery}&quot; için eşleşen girişim yok
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {grouped.map(({ tab, startups }) => (
        <div key={tab.key}>
          <div className="flex items-center gap-2 mb-4">
            <h3 className="text-sm font-semibold text-gray-700">{tab.label}</h3>
            <span className="text-xs text-gray-400 bg-gray-50 border border-gray-100 rounded-full px-2 py-0.5">
              {startups.length} sonuç
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 items-stretch">
            {startups.map((startup) => (
              <div key={`${startup.etkinlik}-${startup.no}`} className="h-full">
                <StartupCard startup={startup} searchQuery={searchQuery} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Sector Results ─────────────────────────────────────────────
function SectorResults({
  filteredStartups,
  tabs,
}: {
  filteredStartups: Startup[];
  tabs: EventTab[];
}) {
  const grouped = useMemo(() => {
    const map = new Map<string, Startup[]>();
    for (const s of filteredStartups) {
      if (!map.has(s.etkinlik)) map.set(s.etkinlik, []);
      map.get(s.etkinlik)!.push(s);
    }
    const result: Array<{ tab: EventTab; startups: Startup[] }> = [];
    for (const tab of tabs) {
      const list = map.get(tab.key);
      if (list && list.length > 0) result.push({ tab, startups: list });
    }
    return result;
  }, [filteredStartups, tabs]);

  return (
    <div className="space-y-10">
      {grouped.map(({ tab, startups }) => (
        <div key={tab.key}>
          <div className="flex items-center gap-2 mb-4">
            <h3 className="text-sm font-semibold text-gray-700">{tab.label}</h3>
            <span className="text-xs text-gray-400 bg-gray-50 border border-gray-100 rounded-full px-2 py-0.5">
              {startups.length} startup
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 items-stretch">
            {startups.map((startup) => (
              <div key={`${startup.etkinlik}-${startup.no}`} className="h-full">
                <StartupCard startup={startup} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
