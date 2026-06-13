"use client";

import * as React from "react";
import { Check, Search, Loader2, RotateCcw } from "lucide-react";
import { cn } from "@/packages/tailwindClassnameMergeLib";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";

// Updated Interface to support nesting
interface Item {
  value: string;
  label: string;
  children?: Item[]; // Optional children for grouping
}

interface MultiSelectComboboxProps {
  items: Item[];
  selectedValues: string[];
  onSelectionChange: (selected: string[]) => void;
  loading?: boolean;
  placeholder?: string;
}

export function MultiSelectCombobox({
  items,
  selectedValues = [],
  onSelectionChange,
  loading,
  placeholder = "Search...",
}: MultiSelectComboboxProps) {
  const handleSelect = (value: string) => {
    const updated = selectedValues.includes(value)
      ? selectedValues.filter((v) => v !== value)
      : [...selectedValues, value];
    onSelectionChange(updated);
  };

  const handleLocalReset = () => {
    onSelectionChange([]);
  };

  const hasSelection = selectedValues.length > 0;

  // Helper to render an individual selectable item
  const renderItem = (item: Item) => {
    const isSelected = selectedValues.includes(item.value);
    return (
      <CommandItem
        key={item.value}
        onSelect={() => handleSelect(item.value)}
        className={cn(
          "flex items-center justify-between px-3 py-2.5 mb-1 cursor-pointer rounded-lg transition-colors border border-transparent",
          isSelected
            ? "bg-blue-50/50 text-blue-700 border-blue-100"
            : "hover:bg-slate-50 text-slate-600"
        )}
      >
        <span
          className={cn(
            "text-sm transition-all",
            isSelected ? "font-bold" : "font-medium"
          )}
        >
          {item.label}
        </span>

        <div
          className={cn(
            "h-4 w-4 rounded border flex items-center justify-center transition-all duration-200",
            isSelected
              ? "bg-blue-600 border-blue-600 scale-110"
              : "border-slate-300 bg-white"
          )}
        >
          {isSelected && (
            <Check className="h-3 w-3 text-white" strokeWidth={4} />
          )}
        </div>
      </CommandItem>
    );
  };

  return (
    <Command className="bg-transparent">
      <div className="flex items-center justify-between px-1 border-b border-slate-100 pb-2 mb-2">
        <div className="flex items-center flex-1">
          <Search className="mr-2 h-4 w-4 text-slate-400 shrink-0" />
          <CommandInput
            placeholder={placeholder}
            className="h-9 border-none focus:ring-0 text-sm placeholder:text-slate-400 w-full"
          />
        </div>

        {hasSelection && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLocalReset}
            className="h-8 px-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 text-[11px] font-bold gap-1 transition-all animate-in fade-in zoom-in-95"
          >
            <RotateCcw className="w-3 h-3" />
            Clear
          </Button>
        )}
      </div>

      <CommandList className="h-[320px] overflow-y-auto custom-scrollbar">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-400">
            <Loader2 className="h-5 w-5 animate-spin mb-2" />
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">
              Fetching Data
            </span>
          </div>
        ) : items.length > 0 ? (
          <div className="px-1">
            {items.map((groupOrItem, idx) => {
              // If item has children, render as a group with a header
              if (groupOrItem.children && groupOrItem.children.length > 0) {
                return (
                  <CommandGroup
                    key={groupOrItem.value || idx}
                    heading={groupOrItem.label}
                    className="[&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:text-slate-400 [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:mb-2 [&_[cmdk-group-heading]]:mt-4"
                  >
                    {groupOrItem.children.map((child) => renderItem(child))}
                  </CommandGroup>
                );
              }
              // If no children, render as a top-level item
              return renderItem(groupOrItem);
            })}
          </div>
        ) : (
          <CommandEmpty className="flex flex-col items-center justify-center h-full text-slate-400 text-xs italic">
            No results found for your search.
          </CommandEmpty>
        )}
      </CommandList>
    </Command>
  );
}
