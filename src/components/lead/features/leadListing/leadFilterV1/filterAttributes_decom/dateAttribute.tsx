"use client";

import React, { useState, useEffect } from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { format, differenceInDays, isValid, parseISO } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import type { DateRange } from "react-day-picker";

const DATE_RANGE_LIST = [
  "All",
  "Today",
  "Last 7 days",
  "Last 29 days",
  "Custom",
];

interface DateAttributeProps {
  filterBy?: Record<string, any>;
  filterKey: string;
  defaultOption: string;
}

const DateAttribute: React.FC<DateAttributeProps> = ({
  filterBy = {},
  filterKey,
  defaultOption = "All",
}) => {
  const [selectedOption, setSelectedOption] = useState(defaultOption);
  const [range, setRange] = useState<DateRange>({
    from: undefined,
    to: undefined,
  });
  const [showDateInputs, setShowDateInputs] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const storedValue = params.get(filterKey);
    if (storedValue) {
      setSelectedOption(storedValue);
      setShowDateInputs(storedValue === "Custom");
    }

    const parsedFromDate = parseISO(params.get("f") || "");
    const parsedToDate = parseISO(params.get("t") || "");

    if (isValid(parsedFromDate) || isValid(parsedToDate)) {
      setRange({ from: parsedFromDate, to: parsedToDate });
    }
  }, [filterKey]);

  const updateURLParams = (option: string, from?: Date, to?: Date) => {
    const params = new URLSearchParams(window.location.search);
    params.set(filterKey, option);
    if (option === "Custom" && from && to) {
      params.set("f", format(from, "yyyy-MM-dd"));
      params.set("t", format(to, "yyyy-MM-dd"));
    } else {
      params.delete("f");
      params.delete("t");
    }
    window.history.replaceState(null, "", `?${params.toString()}`);
  };

  const displayText =
    range.from && range.to
      ? `${format(range.from, "MMM d, yyyy")} - ${format(
          range.to,
          "MMM d, yyyy"
        )}`
      : range.from
      ? `${format(range.from, "MMM d, yyyy")} - End`
      : "Select date range";

  return (
    <div className="max-h-40 min-h-40">
      <h2 className="text-sm md:text-base font-medium">Select Date Range</h2>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="w-full py-1 px-2 text-xs">
            {selectedOption}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-full min-w-5">
          {DATE_RANGE_LIST.map((option) => (
            <DropdownMenuItem
              key={option}
              onClick={() => {
                setSelectedOption(option);
                setShowDateInputs(option === "Custom");
                if (option !== "Custom") {
                  updateURLParams(option);
                }
              }}
            >
              {option}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {showDateInputs && (
        <div className="mt-2">
          <Popover
            open={popoverOpen}
            onOpenChange={(open) => {
              setPopoverOpen(open);
              if (open) {
                setRange({ from: undefined, to: undefined }); // 🔧 Reset both
              }
            }}
          >
            <PopoverTrigger asChild>
              <button
                className="w-full text-left text-xs py-1.5 px-2 border rounded-md shadow-sm flex items-center gap-2 bg-white"
                onClick={() => setPopoverOpen(true)}
              >
                <CalendarIcon className="w-4 h-4 text-gray-500" />
                <span className="truncate">{displayText}</span>
              </button>
            </PopoverTrigger>
            <PopoverContent
              className="w-auto p-0 z-[9999] pointer-events-auto relative"
              align="center"
              onPointerDownOutside={(e) => e.preventDefault()}
            >
              <Calendar
                mode="range"
                numberOfMonths={2}
                selected={range}
                onSelect={(newRange) => {
                  if (newRange?.from) {
                    setRange(newRange);
                    if (newRange.to) {
                      updateURLParams("Custom", newRange.from, newRange.to);
                      setPopoverOpen(false);
                    }
                  }
                }}
                initialFocus
              />
            </PopoverContent>
          </Popover>

          {range.from && range.to && (
            <p className="text-gray-700 text-xs mt-2">
              Total Days: {differenceInDays(range.to, range.from)}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default DateAttribute;
