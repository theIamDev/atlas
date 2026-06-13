"use client";
import { MultiSelectCombobox } from "@/components/ui/multiSelectCombobox";

interface Item {
  label: string;
  value: string;
  children?: Item[]; // Added to support nested statuses
}

interface Props {
  label: string;
  items: Item[];
  loading?: boolean;
  filterKey: string;
  filterBy: Record<string, string[]>;
  onSelectionChange: (key: string, selected: string[]) => void;
}

export const FilterListAttribute = ({
  label,
  items,
  loading,
  filterKey,
  filterBy,
  onSelectionChange,
}: Props) => {
  const selected = filterBy[filterKey] || [];

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <h2 className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-4 px-1">
        {label}
      </h2>

      <div className="flex-1 min-h-0">
        <MultiSelectCombobox
          loading={loading}
          items={items}
          selectedValues={selected}
          onSelectionChange={(vals) => onSelectionChange(filterKey, vals)}
          placeholder={`Search ${label.toLowerCase()}...`}
        />
      </div>
    </div>
  );
};
