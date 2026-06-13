"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import FilterDrawer from "./filterDrawer_N2";
import { decode_url } from "@/packages/filterModule";
import { FilterMap, DisplayMap } from "@/packages/filterModule";

const FilterContainer = () => {
  const searchParams = useSearchParams();

  const [filterDict, setFilterDict] = useState<FilterMap>({});
  const [sortConfig, setSortConfig] = useState<DisplayMap>({});

  useEffect(() => {
    const { filters, display } = decode_url(searchParams);
    setFilterDict(filters);
    setSortConfig(display);
  }, [searchParams]);

  return (
    <div className="w-full overflow-x-auto no-scrollbar py-3 px-4 bg-white border-b">
      <div className="flex items-center gap-2 flex-wrap min-w-max">
        {/* The main Filter trigger */}
        <FilterDrawer />

        {/* Render chips for active filters */}
        {Object.entries(filterDict).map(([key, values]) => {
          // Only show chips that actually have values (ignores empty arrays)
          if (!values || values.length === 0) return null;

          return (
            <div
              key={key}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm font-medium shadow-sm bg-gray-100 text-gray-800 animate-in fade-in zoom-in-95 duration-200"
            >
              <span className="capitalize text-gray-600">
                {key.replace(/_/g, " ")}:
              </span>
              <span className="bg-white text-xs px-2 py-0.5 rounded-full border font-semibold text-primary">
                {values.length === 1 && key.toLowerCase().includes("date")
                  ? "Selected"
                  : values.length}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FilterContainer;
