"use client";

import { useState } from "react";
import { Rocket, Users, Building2, TrendingUp, ChevronDown, ChevronUp } from "lucide-react";
import type { Stats } from "@/lib/types";

interface StatsSectionProps {
  stats: Stats;
  onSectorClick: (sector: string) => void;
  activeSector: string | null;
}

const statCards = [
  { icon: Rocket,    value: "498", label: "Gerçekleşen Sunum",    sub: "9 etkinlik" },
  { icon: Building2, value: "395", label: "Uniq Startup",          sub: "Türkiye genelinde" },
  { icon: Users,     value: "188", label: "Yatırım Alan Startup",  sub: "Etkinlik öncesi/sonrası" },
  { icon: TrendingUp,value: "8",   label: "İş Birliği",            sub: "Partner kurum" },
];

const partners = [
  { name: "Alesta Elektronik Teknoloji Yatırım A.Ş.", type: "Yatırım" },
  { name: "APY Ventures",                              type: "Venture Capital" },
  { name: "Girişim'23",                                type: "Girişimcilik Programı" },
  { name: "Gdz Elektrik",                              type: "Kurumsal Sponsor" },
  { name: "Karşıyaka Belediyesi Kolektif Girişimcilik Merkezi", type: "Kamu Kuruluşu" },
  { name: "TEB",                                        type: "Finans" },
  { name: "Moka",                                       type: "Fintech Sponsor" },
  { name: "İş Bankası",                                 type: "Finans" },
];

export default function StatsSection({ stats, onSectorClick, activeSector }: StatsSectionProps) {
  const [showPartners, setShowPartners] = useState(false);
  const topSectors = stats.sektörel_dağılım.slice(0, 12);

  return (
    <section className="bg-gray-50/50 border-y border-gray-100 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((s) => (
            <div
              key={s.label}
              className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col gap-1"
            >
              <div className="flex items-center gap-2 mb-1">
                <s.icon size={16} className="text-gray-400" />
                <span className="text-xs text-gray-400 font-medium">{s.sub}</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 tracking-tight">{s.value}</p>
              <p className="text-sm text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Top Sectors — clickable */}
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
            En Çok Temsil Edilen Sektörler
            <span className="ml-2 normal-case font-normal text-gray-300">— tıklayarak filtrele</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {topSectors.map((s) => {
              const isActive = activeSector === s.sektör;
              return (
                <button
                  key={s.sektör}
                  onClick={() => onSectorClick(s.sektör)}
                  className={`flex items-center gap-2 rounded-full px-3.5 py-1.5 border transition-all duration-200 cursor-pointer
                    ${isActive
                      ? "bg-gray-900 border-gray-900 shadow-sm"
                      : "bg-white border-gray-100 hover:border-gray-300 hover:shadow-sm shadow-sm"
                    }`}
                >
                  <span className={`text-sm font-medium ${isActive ? "text-white" : "text-gray-700"}`}>
                    {s.sektör}
                  </span>
                  <span className={`text-xs font-semibold rounded-full px-2 py-0.5
                    ${isActive ? "bg-white/20 text-white" : "bg-gray-50 text-gray-400"}`}>
                    {s.girişim_sayısı}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Partner Kurumlar — accordion */}
        <div>
          <button
            onClick={() => setShowPartners((v) => !v)}
            className="w-full flex items-center justify-between group"
          >
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Partner Kurumlar
              <span className="ml-2 normal-case font-normal text-gray-300">({partners.length})</span>
            </p>
            <span className="text-gray-400 group-hover:text-gray-700 transition-colors">
              {showPartners ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </span>
          </button>

          {showPartners && (
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {partners.map((p) => (
                <PartnerCard key={p.name} name={p.name} type={p.type} />
              ))}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}

// ── Partner Card ───────────────────────────────────────────────
function PartnerCard({ name, type }: { name: string; type: string }) {
  const [open, setOpen] = useState(false);

  return (
    <button
      onClick={() => setOpen((v) => !v)}
      className={`w-full text-left bg-white border rounded-2xl p-4 shadow-sm transition-all duration-200
        ${open ? "border-gray-300 shadow-md" : "border-gray-100 hover:border-gray-200 hover:shadow"}`}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-semibold text-gray-800 leading-snug">{name}</p>
        <span className="text-gray-400 flex-shrink-0 mt-0.5">
          {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </span>
      </div>
      {open && (
        <div className="mt-2 pt-2 border-t border-gray-50">
          <span className="inline-block text-xs font-medium text-indigo-600 bg-indigo-50 rounded-full px-2.5 py-1">
            {type}
          </span>
        </div>
      )}
    </button>
  );
}
