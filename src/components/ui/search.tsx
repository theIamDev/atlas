"use client";

import React, { useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Search, Loader2 } from "lucide-react";

type SearchBoxProps<T> = {
  searchResults: T[];
  setSearchTerm: (term: string) => void;
  onSelect?: (item: T) => void;
  placeholder?: string;
  displayKeys: (keyof T)[];
  isLoading?: boolean;
};

const SearchBox = <T extends { id: number }>({
  searchResults,
  setSearchTerm,
  onSelect,
  placeholder = "Search...",
  displayKeys,
  isLoading = true,
}: SearchBoxProps<T>) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [inputValue, setInputValue] = useState("");
  const [open, setOpen] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    setSearchTerm(value);
    setOpen(!!value.trim());
  };

  return (
    <div className="relative w-full max-w-xl">
      <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />

      {isLoading && (
        <Loader2 className="absolute right-3 top-2.5 h-5 w-5 text-gray-400 animate-spin" />
      )}

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Input
            ref={inputRef}
            type="search"
            value={inputValue}
            onChange={handleInputChange}
            placeholder={placeholder}
            className="pl-10 pr-10 py-2 text-sm border-gray-300 focus-visible:ring-1 focus-visible:ring-gray-400"
            onFocus={() => inputValue && setOpen(true)}
          />
        </PopoverTrigger>

        <PopoverContent
          align="center"
          className="w-[var(--radix-popover-trigger-width)] p-0 mt-2 border border-gray-200 
             rounded-md shadow-lg bg-white 
             h-[100vh] sm:h-auto sm:max-h-[60vh] 
             overflow-y-auto"
          onOpenAutoFocus={(e) => e.preventDefault()}
        >
          {isLoading ? (
            <div className="p-4 text-sm text-gray-500 flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading...
            </div>
          ) : searchResults.length > 0 ? (
            <ul className="divide-y divide-gray-100">
              {searchResults.map((item) => (
                <li
                  key={item.id}
                  onClick={() => {
                    onSelect?.(item);
                    setOpen(false);
                  }}
                  className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer transition"
                >
                  <div className="flex-shrink-0 mt-1">
                    <Search className="w-4 h-4 text-blue-500" />
                  </div>

                  <div className="flex flex-col text-sm">
                    <span className="font-medium text-gray-900 leading-5">
                      {String(item[displayKeys[0]])}
                    </span>

                    {displayKeys.slice(1).map((key) => (
                      <span
                        key={String(key)}
                        className="text-gray-500 text-xs leading-4 truncate"
                      >
                        {String(item[key])}
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          ) : inputValue.trim() ? (
            <div className="p-4 text-sm text-gray-500">No results found.</div>
          ) : (
            <div className="p-4 text-sm text-gray-400">
              Start typing to search…
            </div>
          )}
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default SearchBox;
