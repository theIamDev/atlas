"use client";

import { ReactNode } from "react";
import DateRangeSelector from "./dateRangeSelector";

interface Tab {
  id: string;
  name: string;
  icon: ReactNode;
}

interface AnalyticsTabsHeaderProps {
  tabs: Tab[];
  activeTabId: string;
  setActiveTabId: (id: string) => void;
}

export default function AnalyticsTabsHeader({
  tabs,
  activeTabId,
  setActiveTabId,
}: AnalyticsTabsHeaderProps) {
  return (
    <div className="border-b border-gray-300">
      <div className="px-6">
        <div className="flex justify-between items-end h-[42px]">
          <div className="flex gap-6 text-sm font-medium text-gray-600">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTabId(tab.id)}
                className={`flex items-center gap-2 relative pb-[10px] transition-all outline-none ${
                  activeTabId === tab.id
                    ? "text-black font-semibold after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-black"
                    : "hover:text-black"
                }`}
              >
                <span
                  className={
                    activeTabId === tab.id ? "text-black" : "text-gray-400"
                  }
                >
                  {tab.icon}
                </span>
                {tab.name}
              </button>
            ))}
          </div>

          <div className="pb-[6px]">
            <DateRangeSelector />
          </div>
        </div>
      </div>
    </div>
  );
}
