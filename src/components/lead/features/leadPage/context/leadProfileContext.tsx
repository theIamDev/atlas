"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useMemo,
  useCallback,
} from "react";
import { DefaultLead, Lead } from "@/components/lead/features/leadObject";
import { LeadStatus } from "@/components/lead/features/statusObject";
import { TimelineEvents } from "../../timelineObject";
import { useApiContext } from "@/packages/apiServices/apiContext";
import { apiPaths } from "@/components/lead/urls";

interface UserLite {
  id: string;
  name: string;
}

interface LeadProfileContextValue {
  leadProfile: Lead;
  setLeadProfile: React.Dispatch<React.SetStateAction<Lead>>;
  isEditing: boolean;
  setIsEditing: React.Dispatch<React.SetStateAction<boolean>>;
  leadNotFound: boolean;
  statusList: LeadStatus[];
  setStatusList: React.Dispatch<React.SetStateAction<LeadStatus[]>>;
  users: UserLite[];
  setUsers: React.Dispatch<React.SetStateAction<UserLite[]>>;
  timelineEvents: TimelineEvents[];
  setTimelineEvents: React.Dispatch<React.SetStateAction<TimelineEvents[]>>;
  leadId: string;
}

const LeadProfileContext = createContext<LeadProfileContextValue | null>(null);

/**
 * Normalizes backend status variants into a consistent LeadStatus shape.
 */
function normalizeStatus(input: unknown): Partial<LeadStatus> | undefined {
  if (input === null || input === undefined) return undefined;

  if (typeof input === "object") {
    const record = input as Record<string, unknown>;
    const idNum = Number(record.id);
    return {
      id: Number.isFinite(idNum) ? idNum : undefined,
      name: String(record.name ?? record.status ?? ""),
      sub_name: record.sub_name ? String(record.sub_name) : undefined,
      stage_id:
        typeof record.stage_id === "number" ? record.stage_id : undefined,
      is_active: Boolean(record.is_active),
    };
  }

  const idNum = Number(input);
  return Number.isFinite(idNum) ? { id: idNum } : undefined;
}

export const LeadProfileProvider: React.FC<{
  children: React.ReactNode;
  leadId: string;
}> = ({ children, leadId }) => {
  const { callApi } = useApiContext();

  const [isEditing, setIsEditing] = useState(false);
  const [leadProfile, setLeadProfile] = useState<Lead>(DefaultLead);
  const [statusList, setStatusList] = useState<LeadStatus[]>([]);
  const [users, setUsers] = useState<UserLite[]>([]);
  const [timelineEvents, setTimelineEvents] = useState<TimelineEvents[]>([]);
  const [leadNotFound, setLeadNotFound] = useState(false);

  const fetchLeadDetails = useCallback(
    async (signal: AbortSignal) => {
      try {
        const response = await callApi({
          method: "GET",
          server: "BACKEND",
          endpoint: `${apiPaths.LEAD_V1}${leadId}`,
        });

        if (signal.aborted) return;

        if (response && typeof response === "object") {
          const raw = (response as any).data ?? response;
          const normalizedStatus = normalizeStatus(raw?.lead_status);

          setLeadNotFound(false);
          setLeadProfile({
            ...DefaultLead,
            ...raw,
            lead_status: normalizedStatus,
          });
        } else {
          throw new Error("Empty response");
        }
      } catch (error) {
        console.error("[LeadProfileProvider] Fetch Error:", error);
        setLeadNotFound(true);
        setLeadProfile(DefaultLead);
      }
    },
    [leadId, callApi],
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchLeadDetails(controller.signal);
    return () => controller.abort();
  }, [fetchLeadDetails]);

  const value = useMemo(
    () => ({
      leadProfile,
      setLeadProfile,
      isEditing,
      setIsEditing,
      statusList,
      setStatusList,
      users,
      setUsers,
      timelineEvents,
      setTimelineEvents,
      leadId,
      leadNotFound,
    }),
    [
      leadProfile,
      isEditing,
      statusList,
      users,
      timelineEvents,
      leadId,
      leadNotFound,
    ],
  );

  return (
    <LeadProfileContext.Provider value={value}>
      {children}
    </LeadProfileContext.Provider>
  );
};

export const useLeadProfile = () => {
  const context = useContext(LeadProfileContext);
  if (!context) {
    throw new Error("useLeadProfile must be used within a LeadProfileProvider");
  }
  return context;
};
