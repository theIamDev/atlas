"use client";
import React, { useState, useEffect, useCallback } from "react";
import { Settings, Flag, User, Calendar, MapPin } from "lucide-react";

import {
  FilterFactory,
  FilterListAttribute,
  FilterDateAttribute,
} from "@/packages/filterModule";
import { FilterMap, FilterTabConfig } from "@/packages/filterModule/types";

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

const FilterForm = ({ tempFilters, updateTempFilters }: FilterFormProps) => {
  const { hasUserAccess } = useSession();
  const { callApi } = useApiContext();

  const [data, setData] = useState({
    status: [] as any[],
    assignees: [] as any[],
    priorities: [] as any[],
    states: [] as any[],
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

      const groupedStatusList = (statusRes?.data || []).map((stage: any) => ({
        label: stage.name, // The Stage Header
        value: `stage-${stage.id}`,
        children: (stage.statuses || []).map((s: any) => ({
          label: s.name, // The Selectable Status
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
      console.error("Filter mapping error:", err);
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
          label="Status"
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
          label="Priority"
          filterKey="priority"
          filterBy={temp}
          onSelectionChange={update}
          items={data.priorities}
        />
      ),
    },
    {
      id: "assigned_to",
      label: "Assigned",
      icon: User,
      render: (temp, update) => (
        <FilterListAttribute
          label="Owner"
          filterKey="user"
          filterBy={temp}
          onSelectionChange={update}
          items={data.assignees}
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
