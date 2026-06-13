"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import TimelineUI from "@/components/lead/ui/leadPage/timelineUI";
import { toast } from "sonner";
import { useLeadProfile } from "@/components/lead/features/leadPage/context/leadProfileContext";
import { Spinner } from "@/components/ui/icons";
import { useApiContext } from "@/packages/apiServices/apiContext";
import { apiPaths } from "@/components/lead/urls";

// --- Clean Type Definitions ---
export interface TimelineChange {
  from?: string | number | null;
  to: string | number;
  from_name?: string;
  to_name?: string;
}

export interface TimelineEvent {
  id: string | number;
  activity_type: string;
  created_at: string;
  created_by_name: string;
  description: string;
  changes?: Record<string, TimelineChange>;
}

/**
 * Groups events by Month/Year and handles sorting.
 */
const groupEventsByMonth = (
  events: TimelineEvent[],
): Record<string, TimelineEvent[]> => {
  const grouped: Record<string, TimelineEvent[]> = {};

  // Create a sorted copy (Newest First)
  const sorted = [...events].sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  );

  sorted.forEach((event) => {
    const date = new Date(event.created_at);
    const monthYear = date.toLocaleString("default", {
      month: "long",
      year: "numeric",
    });
    if (!grouped[monthYear]) grouped[monthYear] = [];
    grouped[monthYear].push(event);
  });

  return grouped;
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

const TimelineContainer = () => {
  // cast context events to match local TimelineEvent interface
  const { leadId, leadProfile, timelineEvents, setTimelineEvents } =
    useLeadProfile();
  const safeEvents = (timelineEvents || []) as unknown as TimelineEvent[];

  const { callApi } = useApiContext();
  const [activeMonth, setActiveMonth] = useState("");
  const [loading, setLoading] = useState<boolean>(false);

  const monthRefs = useRef<Record<string, HTMLElement>>({});
  const timelineLineRef = useRef<HTMLDivElement>(null);
  const firstEventRef = useRef<HTMLDivElement>(null);
  const lastEventRef = useRef<HTMLDivElement>(null);

  const id = leadId?.toString() || "";

  // 1. Data Fetching
  useEffect(() => {
    const fetchTimeline = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const result = await callApi({
          method: "GET",
          server: "BACKEND",
          endpoint: `${apiPaths.LEAD_TIMELINE_V1}?object_identifier=${id}`,
        });
        if (result?.success && Array.isArray(result.data)) {
          setTimelineEvents(result.data);
        }
      } catch (error) {
        toast.error("Sync Error", { description: "Failed to load timeline." });
      } finally {
        setLoading(false);
      }
    };
    fetchTimeline();
  }, [id, leadProfile, callApi, setTimelineEvents]);

  // 2. Memoized Grouping
  const groupedEvents = useMemo(
    () => groupEventsByMonth(safeEvents),
    [safeEvents],
  );

  // 3. Month Intersection Observer
  useEffect(() => {
    const observe = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveMonth(entry.target.id);
        });
      },
      { rootMargin: "-10% 0px -80% 0px" },
    );

    Object.values(monthRefs.current).forEach((ref) => {
      if (ref) observe.observe(ref);
    });

    return () => observe.disconnect();
  }, [groupedEvents]);

  // 4. Vertical Line Logic
  useEffect(() => {
    if (
      timelineLineRef.current &&
      firstEventRef.current &&
      lastEventRef.current
    ) {
      const start = firstEventRef.current.offsetTop;
      const end = lastEventRef.current.offsetTop;
      timelineLineRef.current.style.top = `${start}px`;
      timelineLineRef.current.style.height = `${end - start}px`;
    }
  }, [groupedEvents]);

  return (
    <div className="relative w-full">
      {loading ? (
        <div className="flex flex-col items-center justify-center h-64 space-y-4">
          <Spinner className="text-blue-600 w-8 h-8 animate-spin" />
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
            Syncing History
          </p>
        </div>
      ) : (
        <TimelineUI
          groupedEvents={groupedEvents}
          activeMonth={activeMonth}
          monthRefs={monthRefs}
          timelineLineRef={timelineLineRef}
          firstEventRef={firstEventRef}
          lastEventRef={lastEventRef}
          formatDate={formatDate}
        />
      )}
    </div>
  );
};

export default TimelineContainer;
