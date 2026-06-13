"use client";

import React, { useEffect, useState, useMemo } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useLeadProfile } from "@/components/lead/features/leadPage/context/leadProfileContext";
import { useApiContext } from "@/packages/apiServices/apiContext";
import { apiPaths } from "@/components/lead/urls";
import { Spinner } from "@/components/ui/icons";
import { toast } from "sonner";
import ComboboxField from "./comboxField";
import { REASON_SUGGESTIONS } from "./reasonSuggestion";

// 1. DATA CACHE (Module-level singleton or use TanStack Query)
// This persists for the duration of the session even if context resets
let globalStatusCache: any[] | null = null;

const TimelineFormV2 = () => {
  const { leadProfile, statusList, setStatusList, setLeadProfile } =
    useLeadProfile();
  const { callApi } = useApiContext();

  const [status, setStatus] = useState<string>("");
  const [priority, setPriority] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState("");

  // 2. OPTIMIZATION: O(1) Lookup Map
  // Pre-computing this prevents the nested loop in the render cycle
  const statusLookupMap = useMemo(() => {
    const map = new Map<string, string>();
    statusList.forEach((stage: any) => {
      stage.statuses?.forEach((s: any) => {
        map.set(String(s.id), s.name);
      });
    });
    return map;
  }, [statusList]);

  const currentStatusName = statusLookupMap.get(status) || "";
  const currentSuggestions = useMemo(
    () => REASON_SUGGESTIONS[currentStatusName] || [],
    [currentStatusName],
  );

  // 3. CACHED FETCHING LOGIC
  useEffect(() => {
    const fetchDropdownOptions = async () => {
      // Check Context first, then Module Cache
      if (statusList.length > 0) return;
      if (globalStatusCache) {
        setStatusList(globalStatusCache);
        return;
      }

      setIsFetching(true);
      try {
        const res = await callApi({
          method: "GET",
          server: "BACKEND",
          endpoint: apiPaths.LEAD_STATUS,
        });
        if (res?.data) {
          globalStatusCache = res.data; // Update module cache
          setStatusList(res.data);
        }
      } catch (err) {
        toast.error("Status sync failed");
      } finally {
        setIsFetching(false);
      }
    };
    fetchDropdownOptions();
  }, [callApi, setStatusList, statusList.length]);

  // Sync internal state with Lead Profile
  useEffect(() => {
    if (leadProfile) {
      setStatus(
        leadProfile.lead_status?.id ? String(leadProfile.lead_status.id) : "",
      );
      setPriority(leadProfile.priority || "");
    }
  }, [leadProfile]);

  const statusOptions = useMemo(
    () =>
      statusList.map((stage: any) => ({
        label: stage.name,
        value: `stage-${stage.id}`,
        children:
          stage.statuses?.map((s: any) => ({
            label: s.name,
            value: String(s.id),
          })) || [],
      })),
    [statusList],
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (description.trim().length < 5) {
      setError("Note is too short.");
      return;
    }
    setIsLoading(true);
    try {
      const response = await callApi({
        method: "PUT",
        server: "BACKEND",
        endpoint: apiPaths.LEAD_ACTION,
        body: {
          id: String(leadProfile.id),
          lead_status_id: status ? parseInt(status) : undefined,
          priority,
          description,
        },
      });

      if (response?.success === false) throw new Error(response.msg);

      // Optimistic Update
      setLeadProfile((prev: any) => ({
        ...prev,
        lead_status: { id: status, name: currentStatusName },
        priority,
      }));

      toast.success("Timeline Updated");
      setDescription("");
    } catch (err: any) {
      toast.error(err.message || "Update failed");
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetching && !statusList.length) {
    return (
      <div className="flex justify-center py-12">
        <Spinner className="animate-spin w-6 h-6" />
      </div>
    );
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-4">
        <ComboboxField
          label="Status"
          value={status}
          setValue={setStatus}
          options={statusOptions}
        />
        <ComboboxField
          label="Priority"
          value={priority}
          setValue={setPriority}
          options={[
            { label: "Cold", value: "cold" },
            { label: "Warm", value: "warm" },
            { label: "Hot", value: "hot" },
          ]}
        />
      </div>

      <div className="space-y-3">
        <Label className="text-[11px] font-bold text-slate-400 uppercase">
          Suggestions
        </Label>
        <div className="flex flex-wrap gap-2">
          {currentSuggestions.map((text, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() =>
                setDescription((prev) => (prev ? `${prev} - ${text}` : text))
              }
              className="text-[11px] px-3 py-1 bg-slate-50 border rounded-full hover:bg-blue-50 transition-all"
            >
              + {text}
            </button>
          ))}
        </div>
        <Textarea
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            setError("");
          }}
          className="min-h-[120px] rounded-xl bg-slate-50/50"
          placeholder="What happened with this lead?"
        />
        {error && <p className="text-xs text-red-500 font-medium">{error}</p>}
      </div>

      <Button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 h-12 rounded-xl"
        disabled={isLoading}
      >
        {isLoading ? <Spinner className="animate-spin" /> : "Update Activity"}
      </Button>
    </form>
  );
};

export default TimelineFormV2;
