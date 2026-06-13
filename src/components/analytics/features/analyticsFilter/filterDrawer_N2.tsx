"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import {
  Drawer,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DrawerClose,
} from "@/components/ui/drawer";
import { SlidersHorizontal, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import FilterForm from "./filterForm_N3";
import { decode_url, encode_url, FilterMap } from "@/packages/filterModule";

const FilterDrawer = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [tempFilters, setTempFilters] = useState<FilterMap>({});

  // Sync draft state with URL when opening
  useEffect(() => {
    if (isOpen) {
      const { filters } = decode_url(searchParams);
      setTempFilters(filters);
    }
  }, [isOpen, searchParams]);

  const handleApply = () => {
    const { display } = decode_url(searchParams);
    const queryString = encode_url(tempFilters, display);
    router.push(`${pathname}?${queryString}`);
    setIsOpen(false);
  };

  // Resets the temporary draft state inside the drawer
  const handleResetDraft = () => {
    setTempFilters({});
  };

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger asChild>
        <Button
          variant="outline"
          className="h-10 rounded-lg gap-2 border-slate-200 text-slate-600"
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span className="font-medium">Filters</span>
        </Button>
      </DrawerTrigger>

      <DrawerContent className="bg-white p-0 border-none max-h-[92vh]">
        <div className="mx-auto w-full max-w-3xl flex flex-col h-full">
          {/* Header with Integrated Reset */}
          <DrawerHeader className="px-6 py-5 flex flex-row items-center justify-between">
            <div className="text-left">
              <DrawerTitle className="text-xl font-bold text-slate-900 tracking-tight">
                FILTERS
              </DrawerTitle>
              <p className="text-xs text-slate-400 font-medium">
                Customize your data view
              </p>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={handleResetDraft}
              className="text-slate-400 hover:text-slate-900 gap-1.5 font-bold text-[10px] uppercase tracking-wider"
            >
              <RotateCcw className="w-3 h-3" />
              Clear All
            </Button>
          </DrawerHeader>

          {/* Main Filter Body */}
          <div className="flex-1 overflow-hidden border-t border-slate-100">
            <FilterForm
              tempFilters={tempFilters}
              updateTempFilters={(k, v) =>
                setTempFilters((p) => ({ ...p, [k]: v }))
              }
            />
          </div>

          {/* Footer Actions */}
          <DrawerFooter className="p-4 md:p-6 bg-white border-t border-slate-100 flex flex-row gap-3">
            <DrawerClose asChild>
              <Button
                variant="ghost"
                className="flex-1 h-12 rounded-lg font-medium text-slate-400"
              >
                Cancel
              </Button>
            </DrawerClose>
            <Button
              onClick={handleApply}
              className="flex-[2.5] h-12 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-colors shadow-md shadow-indigo-100"
            >
              Apply Selection
            </Button>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default FilterDrawer;
