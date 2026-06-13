"use client";

import React, { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import LeadFilterDrawer from "./leadFilterDrawer";
import { decode_url } from "@/packages/filterModule";
import { cn } from "@/packages/tailwindClassnameMergeLib";

interface LeadFilterContainerProps {
  leadCount?: number;
}

const LeadFilterContainer: React.FC<LeadFilterContainerProps> = ({
  leadCount = 0,
}) => {
  const searchParams = useSearchParams();

  // Use the centralized decoder from your module
  const activeFilters = useMemo(() => {
    const { filters } = decode_url(searchParams);
    // Only return entries that actually have selected values
    return Object.entries(filters).filter(
      ([_, values]) => values && values.length > 0
    );
  }, [searchParams]);

  return (
    <div className="w-full bg-white border-b border-slate-100">
      <div className="flex items-center gap-3 px-4 h-14 overflow-x-auto no-scrollbar">
        {/* The Main Filter Trigger */}
        <LeadFilterDrawer />

        {/* Vertical Divider */}
        {activeFilters.length > 0 && (
          <div className="h-6 w-[1px] bg-slate-200 mx-1 shrink-0" />
        )}

        {/* Active Filter Badges */}
        <div className="flex items-center gap-2">
          {activeFilters.map(([key, values]) => (
            <div
              key={key}
              className={cn(
                "flex items-center gap-2.5 px-3 py-1.5 rounded-lg shrink-0",
                "bg-slate-50 border border-slate-100 transition-all hover:bg-slate-100"
              )}
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {key.replace("_", " ")}
              </span>

              <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-md bg-blue-600 text-white text-[10px] font-black">
                {values.length}
              </span>
            </div>
          ))}
        </div>

        {/* Lead Count Summary (Optional) */}
        {leadCount > 0 && (
          <div className="ml-auto pl-4 border-l border-slate-100 hidden md:block">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
              Total Leads: <span className="text-slate-900">{leadCount}</span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeadFilterContainer;
