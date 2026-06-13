"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FilterTabConfig, FilterMap } from "./types";
import { cn } from "../tailwindClassnameMergeLib";

interface FilterFactoryProps {
  tabs: FilterTabConfig[];
  tempFilters: FilterMap;
  onUpdate: (key: string, values: string[]) => void;
}

export const FilterFactory = ({
  tabs,
  tempFilters,
  onUpdate,
}: FilterFactoryProps) => {
  const visibleTabs = tabs.filter((tab) => !tab.condition || tab.condition());

  return (
    <Tabs
      defaultValue={visibleTabs[0]?.id}
      /* FIXED HEIGHT: Prevents the entire drawer from jumping when tabs change */
      className="w-full h-[450px] flex flex-col overflow-hidden"
    >
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar: Fixed width and subtle background */}
        <div className="w-20 md:w-28 bg-slate-50/50 border-r border-slate-100 shrink-0 h-full">
          <TabsList className="flex flex-col h-full bg-transparent p-0 rounded-none">
            {visibleTabs.map((tab) => {
              const hasSelection = (tempFilters[tab.id]?.length || 0) > 0;
              return (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className={cn(
                    "w-full py-7 flex flex-col items-center gap-2 transition-all border-r-2 border-transparent rounded-none",
                    "text-slate-400 data-[state=active]:text-blue-600 data-[state=active]:bg-white data-[state=active]:border-blue-600"
                  )}
                >
                  <tab.icon className="w-5 h-5" />
                  <span className="text-[9px] font-bold uppercase tracking-widest leading-none">
                    {tab.label}
                  </span>

                  {/* Industry Standard Blue Dot for active filters */}
                  {hasSelection && (
                    <div className="absolute top-4 right-4 w-1.5 h-1.5 bg-blue-600 rounded-full" />
                  )}
                </TabsTrigger>
              );
            })}
          </TabsList>
        </div>

        {/* Content Area: Scrolling happens INSIDE here, so height stays stable */}
        <div className="flex-1 bg-white relative h-full">
          {visibleTabs.map((tab) => (
            <TabsContent
              key={tab.id}
              value={tab.id}
              /* overflow-y-auto here ensures lists scroll while the factory height is locked */
              className="mt-0 h-full overflow-y-auto p-6 md:p-8 focus-visible:outline-none animate-in fade-in duration-200"
            >
              {tab.render(tempFilters, onUpdate)}
            </TabsContent>
          ))}
        </div>
      </div>
    </Tabs>
  );
};
