import React, { useState, useEffect, useMemo } from "react";
import { MultiSelectCombobox } from "@/components/lead/ui/multiSelectCombobox";
import { filter_multiselect_change_controller } from "@/components/lead/features/filterObject";

interface FilterAttributesProps {
  label: string;
  fetchData: () => Promise<any[]>;
  filterKey: string;
  filterBy: Record<string, any>;
  itemLabelField?: string;
  itemValueField?: string;
}

const FilterAttributes: React.FC<FilterAttributesProps> = ({
  label,
  fetchData,
  filterKey,
  filterBy,
  itemLabelField = "label",
  itemValueField = "value",
}) => {
  const [selectedValues, setSelectedValues] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [items, setItems] = useState<any[]>([]);

  const memoizedItems = useMemo(() => items, [items]);

  useEffect(() => {
    setSelectedValues(
      Array.isArray(filterBy[filterKey]) ? filterBy[filterKey] : []
    );
  }, [filterBy, filterKey]);

  useEffect(() => {
    const getData = async () => {
      try {
        setLoading(true);
        const itemsListResponse = await fetchData();
        setItems(Array.isArray(itemsListResponse) ? itemsListResponse : []);
      } catch (err) {
        setError("Error fetching data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (memoizedItems.length === 0) {
      getData();
    }
  }, [fetchData, memoizedItems.length]);

  const handleMultiSelectChange = (
    filterBy: Record<string, any>,
    filterName: string,
    selected: string[]
  ) => {
    const params = new URLSearchParams(window.location.search);
    const merged = {
      ...filterBy,
      [filterName]: selected,
    };
    setSelectedValues(selected);
    filter_multiselect_change_controller(params, merged);
  };

  if (error) return <div>{error}</div>;

  return (
    <div className=" flex flex-col justify-start">
      <h2 className="text-sm md:text-base font-medium md:mb-1">{label}</h2>
      <div className="flex-1">
        <MultiSelectCombobox
          loading={loading}
          items={memoizedItems.map((item) => ({
            value: item[itemValueField],
            label: item[itemLabelField],
          }))}
          selectedValues={selectedValues}
          onSelectionChange={(selected) =>
            handleMultiSelectChange(filterBy, filterKey, selected)
          }
        />
      </div>
    </div>
  );
};

export default FilterAttributes;
