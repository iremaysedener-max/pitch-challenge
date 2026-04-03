import masterData from "@/public/master_data.json";
import statsData from "@/public/stats.json";
import type { Startup, Stats, EventTab } from "./types";

export function getAllStartups(): Startup[] {
  return masterData as Startup[];
}

export function getStats(): Stats {
  return statsData as Stats;
}

export function getEventTabs(): EventTab[] {
  const startups = getAllStartups();
  const eventMap = new Map<string, Startup[]>();

  for (const s of startups) {
    if (!eventMap.has(s.etkinlik)) eventMap.set(s.etkinlik, []);
    eventMap.get(s.etkinlik)!.push(s);
  }

  const tabs: EventTab[] = [];
  for (const [key, list] of eventMap.entries()) {
    tabs.push({
      key,
      label: key,
      count: list.length,
      startups: list,
    });
  }
  return tabs;
}

export function getSectorColor(sector: string): string {
  const colors: Record<string, string> = {
    Healthtech: "bg-emerald-50 text-emerald-700",
    Edutech: "bg-blue-50 text-blue-700",
    Gaming: "bg-purple-50 text-purple-700",
    Marketplace: "bg-orange-50 text-orange-700",
    "Social network": "bg-pink-50 text-pink-700",
    Agritech: "bg-lime-50 text-lime-700",
    SaaS: "bg-indigo-50 text-indigo-700",
    Sustainability: "bg-teal-50 text-teal-700",
    Foodtech: "bg-amber-50 text-amber-700",
    AI: "bg-violet-50 text-violet-700",
    Fintech: "bg-cyan-50 text-cyan-700",
    Energy: "bg-yellow-50 text-yellow-700",
    "Fashion & Beauty": "bg-rose-50 text-rose-700",
    Logistics: "bg-sky-50 text-sky-700",
    Biotech: "bg-green-50 text-green-700",
    "Social good": "bg-fuchsia-50 text-fuchsia-700",
    Hrtech: "bg-blue-50 text-blue-600",
    Sports: "bg-orange-50 text-orange-600",
    Mobility: "bg-slate-50 text-slate-700",
    Productivity: "bg-indigo-50 text-indigo-600",
    Deeptech: "bg-gray-50 text-gray-700",
    IoT: "bg-teal-50 text-teal-600",
    Software: "bg-blue-50 text-blue-800",
    Marketing: "bg-pink-50 text-pink-600",
    "AR-VR": "bg-purple-50 text-purple-600",
    Electronics: "bg-zinc-50 text-zinc-700",
    Construction: "bg-stone-50 text-stone-700",
    Legaltech: "bg-neutral-50 text-neutral-700",
    Web3: "bg-violet-50 text-violet-600",
  };
  return colors[sector] ?? "bg-gray-50 text-gray-600";
}
