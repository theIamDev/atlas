"use client";
import { useState, useEffect, useMemo } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { decode_url, encode_url } from "./utils";

export function useFilterManager() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const decoded = useMemo(() => decode_url(searchParams), [searchParams]);
  const [tempFilters, setTempFilters] = useState<Record<string, string[]>>({});

  useEffect(() => {
    setTempFilters(decoded.filters);
  }, [decoded.filters]);

  const updateTempFilter = (key: string, values: string[]) => {
    setTempFilters((prev) => ({ ...prev, [key]: values }));
  };

  const applyFilters = () => {
    const query = encode_url(tempFilters, decoded.display);
    router.push(`${pathname}?${query}`, { scroll: false });
  };

  return {
    activeFilters: decoded.filters,
    tempFilters,
    updateTempFilter,
    applyFilters,
  };
}
