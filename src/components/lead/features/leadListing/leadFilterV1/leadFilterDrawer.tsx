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
import { Button } from "@/components/ui/button";
import { SlidersHorizontal, RotateCcw, X } from "lucide-react";
import FilterForm from "./filterForm";
import { decode_url, encode_url, FilterMap } from "@/packages/filterModule";

const LeadFilterDrawer = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);
  const [tempFilters, setTempFilters] = useState<FilterMap>({});

  // Sync internal state when drawer opens
  useEffect(() => {
    if (isOpen) {
      const { filters } = decode_url(searchParams);
      setTempFilters(filters);
    }
  }, [isOpen, searchParams]);

  const handleApply = () => {
    // Preserve current display settings while updating filters
    const { display } = decode_url(searchParams);
    const queryString = encode_url(tempFilters, display);
    router.push(`${pathname}?${queryString}`);
    setIsOpen(false);
  };

  const handleClearAll = () => {
    setTempFilters({}); // Local reset within the drawer
  };

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger asChild>
        <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 border border-slate-200 hover:bg-slate-50 transition-all active:scale-95">
          <SlidersHorizontal className="w-4 h-4 text-slate-500" />
          <span className="hidden sm:inline">Filters</span>
        </button>
      </DrawerTrigger>

      {/* No side gaps on mobile, clean slate-100 border */}
      <DrawerContent className="bg-white p-0 border-none max-h-[96vh]">
        <div className="mx-auto w-full max-w-3xl flex flex-col h-full">
          {/* Header Area */}
          <DrawerHeader className="px-6 py-5 flex flex-row items-center justify-between border-b border-slate-50">
            <div className="text-left">
              <DrawerTitle className="text-lg font-bold text-slate-900 uppercase tracking-tight">
                Refine Leads
              </DrawerTitle>
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">
                Configure your view
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClearAll}
                className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 text-[11px] font-bold uppercase tracking-wider gap-1.5"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </Button>
              <DrawerClose asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full h-8 w-8 text-slate-400"
                >
                  <X className="w-4 h-4" />
                </Button>
              </DrawerClose>
            </div>
          </DrawerHeader>

          {/* Main Form Body - This remains stable height */}
          <div className="flex-1 overflow-hidden bg-white">
            <FilterForm
              tempFilters={tempFilters}
              updateTempFilters={(key, values) =>
                setTempFilters((prev) => ({ ...prev, [key]: values }))
              }
            />
          </div>

          {/* Footer Area - Consistent padding and industry colors */}
          <DrawerFooter className="p-4 md:p-6 bg-slate-50/50 border-t border-slate-100 flex flex-row gap-3">
            <DrawerClose asChild>
              <Button
                variant="ghost"
                className="flex-1 h-12 text-slate-500 font-bold text-sm hover:bg-slate-100"
              >
                Cancel
              </Button>
            </DrawerClose>
            <Button
              onClick={handleApply}
              className="flex-[2] h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md shadow-blue-100 transition-all active:scale-[0.98]"
            >
              Apply Selection
            </Button>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default LeadFilterDrawer;
