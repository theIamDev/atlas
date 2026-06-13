"use client";

import React from "react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ChevronsUpDown, Check } from "lucide-react";
import { cn } from "@/packages/tailwindClassnameMergeLib";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

type Option = {
  label?: string;
  value?: string;
  name?: string; // Support for old 'name' property
  id?: string; // Support for old 'id' property
  children?: Option[];
};

type ComboboxFieldProps = {
  label: string;
  value: string;
  setValue: (val: string) => void;
  options: Option[] | string[];
  placeholder?: string;
};

const ComboboxField = ({
  label,
  value,
  setValue,
  options,
  placeholder,
}: ComboboxFieldProps) => {
  const [open, setOpen] = React.useState(false);
  const showSearch = options.length > 5;

  // Recursive helper to find the label for the current value
  const getSelectedLabel = () => {
    if (!value) return placeholder;

    const findInOptions = (opts: any[]): string | null => {
      for (const opt of opts) {
        if (typeof opt === "string") {
          if (opt === value) return opt;
        } else {
          // Check standard or mapped properties
          const optValue = opt.value || opt.id;
          const optLabel = opt.label || opt.name;

          if (optValue === value) return optLabel;
          if (opt.children) {
            const found = findInOptions(opt.children);
            if (found) return found;
          }
        }
      }
      return null;
    };

    return findInOptions(options) || placeholder;
  };

  const renderOption = (option: any) => {
    const optionId =
      typeof option === "string" ? option : option.value || option.id;
    const optionLabel =
      typeof option === "string" ? option : option.label || option.name;

    if (!optionId || !optionLabel) return null;

    return (
      <CommandItem
        key={optionId}
        value={optionLabel} // cmdk uses this for searching
        onSelect={() => {
          setValue(optionId);
          setOpen(false);
        }}
        className="px-3 py-2 text-sm hover:bg-slate-100 rounded-md cursor-pointer flex items-center justify-between"
      >
        {optionLabel}
        <Check
          className={cn(
            "ml-auto h-4 w-4 text-blue-600 transition-opacity",
            value === optionId ? "opacity-100" : "opacity-0",
          )}
        />
      </CommandItem>
    );
  };

  return (
    <div className="space-y-2">
      <Label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">
        {label}
      </Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between h-12 px-4 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 hover:bg-slate-50 transition-all"
          >
            <span className="truncate">{getSelectedLabel()}</span>
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[--radix-popover-trigger-width] p-0 z-50 border border-slate-200 rounded-xl shadow-xl bg-white">
          <Command>
            {showSearch && (
              <div className="flex items-center border-b border-slate-100 px-3">
                <CommandInput
                  placeholder={`Search ${label.toLowerCase()}...`}
                  className="h-10 w-full bg-transparent py-3 text-sm outline-none placeholder:text-slate-400"
                />
              </div>
            )}
            <CommandList className="max-h-64 overflow-auto p-1 custom-scrollbar">
              <CommandEmpty className="text-sm text-slate-500 px-4 py-6 text-center">
                No results found.
              </CommandEmpty>

              {options.map((option: any, idx) => {
                // If it's a Stage (Group)
                if (option.children && option.children.length > 0) {
                  return (
                    <CommandGroup
                      key={option.value || idx}
                      heading={option.label || option.name}
                      className="[&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:text-slate-400 [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-2"
                    >
                      {option.children.map((child: any) => renderOption(child))}
                    </CommandGroup>
                  );
                }
                // If it's a flat item
                return renderOption(option);
              })}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default ComboboxField;
