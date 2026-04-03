import { getEventTabs, getStats } from "@/lib/data";
import PitchClient from "@/components/PitchClient";

export default function Home() {
  const tabs = getEventTabs();
  const stats = getStats();
  return <PitchClient tabs={tabs} stats={stats} />;
}
