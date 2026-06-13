// packages/filter-module/types.ts

// The shape of our filter dictionary (e.g., { status: ["active", "pending"] })
export type FilterMap = Record<string, string[]>;

// The pagination/sorting params (e.g., { page: "1", sort_by: "created_at" })
export type DisplayMap = Record<string, string>;

// Combine them into the State object used by decode/encode
export interface FilterState {
  filters: FilterMap;
  display: DisplayMap;
}

// The signature for the update function
export type UpdateFilterFn = (key: string, values: string[]) => void;

export interface FilterTabConfig {
  id: string;
  label: string;
  icon: any;
  condition?: () => boolean;
  render: (temp: FilterMap, update: UpdateFilterFn) => React.ReactNode;
}
