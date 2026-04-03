"use client";

import { ExternalLink, Link2, User } from "lucide-react";
import { getSectorColor } from "@/lib/data";
import type { Startup } from "@/lib/types";

interface StartupCardProps {
  startup: Startup;
  searchQuery?: string;
}

function highlight(text: string, query: string): React.ReactNode {
  if (!query.trim()) return text;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  const parts = text.split(regex);
  return parts.map((part, i) =>
    regex.test(part) ? (
      <mark key={i} className="bg-yellow-100 text-yellow-900 rounded px-0.5">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export default function StartupCard({ startup, searchQuery = "" }: StartupCardProps) {
  const sectorColor = getSectorColor(startup.sektör);

  return (
    <div className="h-full bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-gray-200 transition-all duration-300 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 text-base leading-snug">
            {highlight(startup.girişim_adı, searchQuery)}
          </h3>
        </div>
        <span
          className={`flex-shrink-0 text-xs font-medium px-2.5 py-1 rounded-full ${sectorColor}`}
        >
          {startup.sektör}
        </span>
      </div>

      {/* Description — fixed 3-line space so cards align */}
      <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 flex-1">
        {startup.açıklama || ""}
      </p>

      {/* Footer */}
      <div className="pt-3 border-t border-gray-50 flex flex-col gap-2">
        {/* Founder LinkedIn */}
        {startup.founder && (
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
              Founder LinkedIn
            </span>
            {startup.founder_linkedin ? (
              <a
                href={startup.founder_linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-blue-600 transition-colors w-fit"
              >
                <Link2 size={12} className="flex-shrink-0" />
                <span className="truncate max-w-[180px]">{startup.founder}</span>
              </a>
            ) : (
              <div className="flex items-center gap-1.5 text-xs text-gray-400">
                <User size={12} className="flex-shrink-0" />
                <span className="truncate max-w-[180px]">{startup.founder}</span>
              </div>
            )}
          </div>
        )}

        {/* Website button */}
        {startup.web_url && (
          <a
            href={startup.web_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 text-xs font-medium text-gray-900 bg-gray-50 hover:bg-gray-900 hover:text-white px-3 py-2 rounded-lg transition-all duration-200 w-full"
          >
            <ExternalLink size={12} />
            <span>Web Sitesine Git</span>
          </a>
        )}
      </div>
    </div>
  );
}
