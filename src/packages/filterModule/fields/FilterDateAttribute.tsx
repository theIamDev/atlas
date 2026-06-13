"use client";

import { useState, useEffect, useMemo } from "react";
import {
  format,
  parseISO,
  isValid,
  subDays,
  startOfDay,
  endOfDay,
  isAfter,
  isBefore,
} from "date-fns";
import { Calendar as CalendarIcon, ChevronLeft } from "lucide-react";
import { DateRange } from "react-day-picker";
import { cn } from "@/packages/tailwindClassnameMergeLib";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { FilterMap, UpdateFilterFn } from "../types";

export const FilterDateAttribute = ({
  filterBy,
  filterKey,
  onSelectionChange,
}: {
  filterBy: FilterMap;
  filterKey: string;
  onSelectionChange: UpdateFilterFn;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showCustom, setShowCustom] = useState(false);

  // Parse parent state
  const externalRange = useMemo(() => {
    const values = filterBy[filterKey] || [];
    if (values.length === 2) {
      const from = parseISO(values[0]);
      const to = parseISO(values[1]);
      return isValid(from) && isValid(to) ? { from, to } : undefined;
    }
    return undefined;
  }, [filterBy, filterKey]);

  const [date, setDate] = useState<DateRange | undefined>(externalRange);

  useEffect(() => {
    setDate(externalRange);
  }, [externalRange]);

  // Push to parent helper
  const commitToParent = (range: DateRange | undefined) => {
    if (range?.from && range?.to) {
      onSelectionChange(filterKey, [
        format(range.from, "yyyy-MM-dd"),
        format(range.to, "yyyy-MM-dd"),
      ]);
    } else if (!range) {
      onSelectionChange(filterKey, []);
    }
  };

  // HANDLER: Presets (These close the popover)
  const handlePresetUpdate = (range: DateRange | undefined) => {
    setDate(range);
    commitToParent(range);
    setIsOpen(false);
    setShowCustom(false);
  };

  // HANDLER: Custom Calendar (This stays open)
  const handleCalendarClick = (selectedDay: Date | undefined) => {
    if (!selectedDay) return;

    let newRange: DateRange;

    // Logic: If we don't have a start, or we already have a full range, start new
    if (
      !date?.from ||
      (date.from && date.to && !isSameDay(date.from, date.to))
    ) {
      newRange = { from: selectedDay, to: selectedDay };
    }
    // Logic: If we have a 'from' but no 'to' (or it's a single day)
    else {
      if (isBefore(selectedDay, date.from)) {
        newRange = { from: selectedDay, to: date.from };
      } else {
        newRange = { from: date.from, to: selectedDay };
      }
    }

    setDate(newRange);
    commitToParent(newRange);
    // Notice: NO setIsOpen(false) here. It stays open as requested.
  };

  const presets = [
    {
      label: "Today",
      value: { from: startOfDay(new Date()), to: endOfDay(new Date()) },
    },
    {
      label: "Last 7 Days",
      value: { from: subDays(new Date(), 6), to: new Date() },
    },
    {
      label: "Last 30 Days",
      value: { from: subDays(new Date(), 29), to: new Date() },
    },
    { label: "Lifetime", value: undefined },
  ];

  return (
    <div className="grid gap-2 p-1">
      <Popover
        open={isOpen}
        onOpenChange={(val) => {
          setIsOpen(val);
          if (!val) setShowCustom(false);
        }}
      >
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              "w-full justify-start text-left font-normal h-10 text-xs shadow-sm",
              !date && "text-muted-foreground",
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4 opacity-70" />
            <span className="truncate">
              {date?.from
                ? isSameDay(date.from, date.to!)
                  ? format(date.from, "MMM d, yyyy")
                  : `${format(date.from, "MMM d")} - ${format(date.to!, "MMM d, yyyy")}`
                : "Lifetime"}
            </span>
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-auto p-0 shadow-2xl border-muted"
          align="start"
        >
          {!showCustom ? (
            <div className="flex flex-col w-48 p-1">
              <p className="text-[10px] font-bold text-muted-foreground uppercase px-3 py-2">
                Select Range
              </p>
              {presets.map((p) => (
                <Button
                  key={p.label}
                  variant="ghost"
                  className="justify-start text-xs h-9 px-3"
                  onClick={() => handlePresetUpdate(p.value)}
                >
                  {p.label}
                </Button>
              ))}
              <div className="h-px bg-muted my-1" />
              <Button
                variant="ghost"
                className="justify-between text-xs h-9 px-3 text-primary font-medium"
                onClick={() => setShowCustom(true)}
              >
                Custom Range <CalendarIcon className="h-3.5 w-3.5" />
              </Button>
            </div>
          ) : (
            <div className="flex flex-col animate-in fade-in duration-200">
              <div className="flex items-center justify-between p-2 border-b bg-muted/30">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 px-2 text-[11px]"
                  onClick={() => setShowCustom(false)}
                >
                  <ChevronLeft className="mr-1 h-3 w-3" /> Back
                </Button>
                <span className="text-[11px] font-bold text-muted-foreground uppercase px-2">
                  Custom Range
                </span>
              </div>

              <Calendar
                initialFocus
                mode="single" // Using single mode but managing range manually for total control
                selected={date?.from}
                onSelect={handleCalendarClick}
                numberOfMonths={2}
                disabled={(date) => isAfter(date, new Date())} // Optional: disable future
                // We use modifiers to show the "range" visually even in single mode
                modifiers={{
                  start: date?.from,
                  end: date?.to,
                  range: date,
                }}
                modifiersClassNames={{
                  range: "bg-accent text-accent-foreground",
                  start: "bg-primary text-primary-foreground rounded-l-md",
                  end: "bg-primary text-primary-foreground rounded-r-md",
                }}
                className="p-3"
              />

              <div className="p-3 border-t bg-muted/10 text-center">
                <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-tighter">
                  {isSameDay(date?.from!, date?.to!)
                    ? "Select End Date"
                    : "Range Selected (Click again to reset)"}
                </p>
              </div>
            </div>
          )}
        </PopoverContent>
      </Popover>
    </div>
  );
};

function isSameDay(d1: Date, d2: Date) {
  if (!d1 || !d2) return false;
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
}
