"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Settings, Flag, User, Calendar, MapPin } from "lucide-react";

// Standardized Filter Module Components
import {
  FilterFactory,
  FilterListAttribute,
  FilterDateAttribute,
} from "@/packages/filterModule";
import { FilterMap, FilterTabConfig } from "@/packages/filterModule/types";

// Domain & Context Imports
import { useSession } from "@/packages/auth2/client/authentication/sessionContext";
import { useApiContext } from "@/packages/apiServices/apiContext";
import {
  get_priority_list,
  get_state_list,
} from "@/components/lead/features/leadObject";
import { apiPaths } from "@/components/analytics/urls";
import ACCESS from "@/global/roles";

interface FilterFormProps {
  tempFilters: FilterMap;
  updateTempFilters: (key: string, values: string[]) => void;
}

// Defining internal item type to support nested children for headers
interface FilterItem {
  label: string;
  value: string;
  children?: FilterItem[];
}

const FilterForm = ({ tempFilters, updateTempFilters }: FilterFormProps) => {
  const { hasUserAccess } = useSession();
  const { callApi } = useApiContext();

  const [data, setData] = useState({
    status: [] as FilterItem[],
    assignees: [] as FilterItem[],
    priorities: [] as FilterItem[],
    states: [] as FilterItem[],
    loading: true,
  });

  const loadData = useCallback(async () => {
    setData((prev) => ({ ...prev, loading: true }));
    try {
      const [statusRes, userRes, priorityRes, stateRes] = await Promise.all([
        callApi({
          method: "GET",
          server: "BACKEND",
          endpoint: apiPaths.LEAD_STATUS,
        }),
        callApi({
          method: "GET",
          server: "BACKEND",
          endpoint: apiPaths.LEAD_USER,
        }),
        get_priority_list(),
        get_state_list(),
      ]);

      // NESTED MAPPING: Stage (Header) -> Statuses (Selectable)
      const groupedStatusList = (statusRes?.data || []).map((stage: any) => ({
        label: stage.name, // Used as CommandGroup heading
        value: `stage-${stage.id}`,
        children: (stage.statuses || []).map((s: any) => ({
          label: s.name,
          value: String(s.id),
        })),
      }));

      setData({
        status: groupedStatusList,
        assignees: (userRes?.data || []).map((u: any) => ({
          label: u.full_name,
          value: String(u.user_id),
        })),
        priorities: (priorityRes || []).map((p: any) => ({
          label: p.value,
          value: String(p.id),
        })),
        states: (stateRes || []).map((s: any) => ({
          label: s.value,
          value: String(s.id),
        })),
        loading: false,
      });
    } catch (err) {
      console.error("Filter Module Data Error:", err);
      setData((prev) => ({ ...prev, loading: false }));
    }
  }, [callApi]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const tabs: FilterTabConfig[] = [
    {
      id: "status",
      label: "Status",
      icon: Settings,
      render: (temp, update) => (
        <FilterListAttribute
          label="Lead Status"
          filterKey="status"
          filterBy={temp}
          onSelectionChange={update}
          items={data.status}
          loading={data.loading}
        />
      ),
    },
    {
      id: "priority",
      label: "Priority",
      icon: Flag,
      render: (temp, update) => (
        <FilterListAttribute
          label="Priority Level"
          filterKey="priority"
          filterBy={temp}
          onSelectionChange={update}
          items={data.priorities}
          loading={data.loading}
        />
      ),
    },
    {
      id: "assigned_to",
      label: "Owner",
      icon: User,
      render: (temp, update) => (
        <FilterListAttribute
          label="Assigned Member"
          filterKey="user"
          filterBy={temp}
          onSelectionChange={update}
          items={data.assignees}
          loading={data.loading}
        />
      ),
    },
    {
      id: "date",
      label: "Date",
      icon: Calendar,
      render: (temp, update) => (
        <FilterDateAttribute
          filterKey="date"
          filterBy={temp}
          onSelectionChange={update}
        />
      ),
    },
  ];

  return (
    <FilterFactory
      tabs={tabs}
      tempFilters={tempFilters}
      onUpdate={updateTempFilters}
    />
  );
};

export default FilterForm;
