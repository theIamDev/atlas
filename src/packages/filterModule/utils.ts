// packages/filter-module/utils.ts
import { FilterState } from "./types";

const DISPLAY_KEYS = ["sort_by", "order_by", "page", "limit", "per_page"];

export function decode_url(searchParams: URLSearchParams): FilterState {
  const filters: Record<string, string[]> = {};
  const display: Record<string, string> = {};

  searchParams.forEach((value, key) => {
    if (!value) return;
    if (DISPLAY_KEYS.includes(key)) {
      display[key] = value;
    } else {
      // Logic for dates: [from, to] or other multi-selects
      filters[key] = value.split(",");
    }
  });
  return { filters, display };
}

export function encode_url(
  filters: Record<string, string[]>,
  display: Record<string, string>
): string {
  const params = new URLSearchParams();

  // Handle pagination/sorting
  Object.entries(display).forEach(([k, v]) => v?.trim() && params.set(k, v));

  // Handle filters (joining array to comma separated string)
  Object.entries(filters).forEach(([k, v]) => {
    const valid = v.filter((val) => val && val.trim() !== "");
    if (valid.length > 0) {
      params.set(k, valid.join(","));
    }
  });

  return params.toString();
}
