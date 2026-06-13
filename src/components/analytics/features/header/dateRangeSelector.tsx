"use client";

import {
  format as fmt,
  subDays,
  startOfToday,
  parseISO,
  isValid,
} from "date-fns";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSearchParams } from "next/navigation";

// Normalized keys for internal logic (switch cases)
type RangeKey =
  | "lifetime"
  | "today"
  | "last_7_days"
  | "last_29_days"
  | "custom";

const today = startOfToday();

function getDateRangeLabel(
  key: RangeKey,
  customStart?: string,
  customEnd?: string,
) {
  switch (key) {
    case "last_29_days":
      return `${fmt(subDays(today, 28), "MMM d")} – ${fmt(
        today,
        "MMM d, yyyy",
      )}`;
    case "last_7_days":
      return `${fmt(subDays(today, 6), "MMM d")} – ${fmt(
        today,
        "MMM d, yyyy",
      )}`;
    case "today":
      return fmt(today, "MMM d, yyyy");
    case "lifetime":
      return "All time";
    case "custom":
      if (customStart && customEnd) {
        const s = parseISO(customStart);
        const e = parseISO(customEnd);
        if (isValid(s) && isValid(e)) {
          return `${fmt(s, "MMM d")} – ${fmt(e, "MMM d, yyyy")}`;
        }
      }
      return "Custom Range";
    default:
      return fmt(today, "MMM d, yyyy");
  }
}

export default function DateRangeDisplay() {
  const searchParams = useSearchParams();

  // 1. Get raw string from URL: "Last 7 days" or "Custom,2026-01-01,2026-02-28"
  const dateRaw = searchParams.get("date") || "Today";
  const dateArray = dateRaw.split(",");

  // 2. Normalize: "Last 7 days" -> "last_7_days"
  const rawLabel = dateArray[0];
  const normalizedKey = rawLabel.toLowerCase().replace(/ /g, "_") as RangeKey;

  const from = dateArray[1];
  const to = dateArray[2];

  const dateLabel = getDateRangeLabel(normalizedKey, from, to);

  return (
    <Button
      variant="ghost"
      className="h-auto px-2 py-0 text-right text-sm font-normal text-gray-600 hover:bg-transparent cursor-default"
    >
      <div className="flex flex-col items-end text-sm">
        <span className="text-xs text-gray-500 leading-tight">{dateLabel}</span>
        <span className="flex items-center gap-1 font-medium text-gray-900">
          {rawLabel}
        </span>
      </div>
    </Button>
  );
}
