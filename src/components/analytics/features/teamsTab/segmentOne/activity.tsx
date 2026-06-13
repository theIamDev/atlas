import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  Clock,
  Phone,
  Mail,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  User,
  ExternalLink,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MousePointerClick,
} from "lucide-react";
import { useApiContext } from "@/packages/apiServices/apiContext";
import { apiPaths } from "@/components/analytics/urls";
import { useSearchParams } from "next/navigation";
import { format, isToday, isYesterday, parseISO } from "date-fns";
import Link from "next/link";

// --- Types ---
interface ChangeDetail {
  from: any;
  to: any;
  from_name?: string;
  to_name?: string;
}

interface LogEntry {
  id: number;
  activity_type: string;
  leadid?: number;
  changes: Record<string, ChangeDetail | any>;
  description: string;
  created_at: string;
  created_by_name: string;
}

interface ActivityFeedProps {
  agentName?: string;
  agentId: number;
}

const Activity: React.FC<ActivityFeedProps> = ({ agentName, agentId }) => {
  const { callApi } = useApiContext();
  const searchParams = useSearchParams();

  // --- State ---
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  // Pagination State
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // --- Helpers ---
  const resolveValue = (val: any, nameVal?: string) => {
    if (nameVal) return nameVal;
    if (val === null || val === undefined || val === "")
      return <span className="text-gray-300 italic">Empty</span>;
    return String(val);
  };

  const formatKey = (key: string) => {
    return key
      .replace(/_id$/, "")
      .replace(/_/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  };

  const getActionStyle = (desc: string) => {
    const d = desc.toLowerCase();
    if (d.includes("won") || d.includes("closed"))
      return {
        border: "border-l-emerald-500",
        icon: <CheckCircle2 className="text-emerald-500" size={16} />,
        bg: "bg-emerald-50/50",
      };
    if (d.includes("call") || d.includes("rnr"))
      return {
        border: "border-l-blue-400",
        icon: <Phone className="text-blue-400" size={16} />,
        bg: "bg-blue-50/50",
      };
    if (d.includes("email"))
      return {
        border: "border-l-indigo-400",
        icon: <Mail className="text-indigo-400" size={16} />,
        bg: "bg-indigo-50/50",
      };
    return {
      border: "border-l-slate-300",
      icon: <Clock className="text-slate-400" size={16} />,
      bg: "bg-white",
    };
  };

  // --- Fetching Logic ---
  const fetchLogs = useCallback(
    async (pageNum: number, isRefresh = false) => {
      if (loading) return;
      setLoading(true);

      try {
        const params = new URLSearchParams(searchParams.toString());
        params.set("created_by", agentId.toString());
        params.set("page", pageNum.toString());
        params.set("page_size", "20"); // Standard feed size

        const response = await callApi({
          method: "GET",
          server: "BACKEND",
          endpoint: `${apiPaths.USER_ACTION}?${params.toString()}`,
        });

        if (response?.success) {
          const newData = response.data.results || response.data; // Handle DRF pagination or raw list

          if (isRefresh) {
            setLogs(newData);
          } else {
            setLogs((prev) => [...prev, ...newData]);
          }

          // Determine if more data exists
          // (Adjust logic based on your backend response: e.g., response.data.next !== null)
          setHasMore(newData.length === 20);
        }
      } catch (err) {
        console.error("Failed to load activity:", err);
      } finally {
        setLoading(false);
        setInitialLoading(false);
      }
    },
    [agentId, callApi, searchParams],
  );

  // Initial Load
  useEffect(() => {
    setPage(1);
    fetchLogs(1, true);
  }, [agentId, searchParams]); // Reset when filters change

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchLogs(nextPage);
  };

  const handleRefresh = () => {
    setPage(1);
    fetchLogs(1, true);
  };

  // --- Grouping ---
  const groupedLogs = useMemo(() => {
    const groups: Record<string, LogEntry[]> = {};
    logs.forEach((log) => {
      const date = parseISO(log.created_at);
      let key = format(date, "EEEE, MMMM do");
      if (isToday(date)) key = "Today's Activity";
      if (isYesterday(date)) key = "Yesterday";
      if (!groups[key]) groups[key] = [];
      groups[key].push(log);
    });
    return groups;
  }, [logs]);

  return (
    <div className="flex flex-col h-full bg-slate-50/30">
      {/* 1. Header */}
      <div className="flex items-center justify-between px-6 py-5 bg-white border-b border-slate-100 sticky top-0 z-10">
        <div>
          <h1 className="text-lg font-bold text-slate-800 tracking-tight">
            Activity Feed
          </h1>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Real-time updates for{" "}
            <span className="font-semibold text-blue-600">
              {agentName || "Agent"}
            </span>
          </p>
        </div>
        <button
          onClick={handleRefresh}
          disabled={loading}
          className="p-2 hover:bg-slate-100 rounded-full transition-all active:scale-95 text-slate-400 hover:text-blue-600"
        >
          {loading && page === 1 ? (
            <Loader2 className="animate-spin" size={20} />
          ) : (
            <Clock size={20} />
          )}
        </button>
      </div>

      {/* 2. Content */}
      <div className="flex-grow overflow-y-auto px-4 py-6 space-y-8 custom-scrollbar">
        {initialLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3 text-slate-400">
            <Loader2 className="animate-spin" size={32} />
            <p className="text-sm font-medium">Assembling feed...</p>
          </div>
        ) : (
          <>
            {Object.entries(groupedLogs).map(([dateLabel, items]) => (
              <div key={dateLabel} className="space-y-4">
                <div className="flex items-center gap-3 pl-2">
                  <Calendar size={13} className="text-slate-400" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    {dateLabel}
                  </span>
                  <div className="h-px bg-slate-200 flex-grow" />
                </div>

                <div className="space-y-3">
                  {items.map((log) => {
                    const style = getActionStyle(log.description);
                    const isExpanded = expandedId === log.id;
                    return (
                      <div
                        key={log.id}
                        className={`bg-white rounded-xl shadow-sm border border-slate-200/60 overflow-hidden ${style.border} border-l-4 transition-all hover:shadow-md`}
                      >
                        <div className="p-4 flex gap-4">
                          <div
                            className={`mt-1 w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${style.bg} border border-slate-100`}
                          >
                            {style.icon}
                          </div>

                          <div className="flex-grow min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <Link
                                href={`/lead/${log.leadid}`}
                                className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-600 rounded text-[11px] font-bold transition-colors border border-slate-200"
                              >
                                <User size={10} /> Lead #{log.leadid || "N/A"}
                                <ExternalLink size={10} />
                              </Link>
                              <span className="text-[10px] text-slate-400 font-medium">
                                • {format(parseISO(log.created_at), "h:mm a")}
                              </span>
                            </div>

                            <p className="text-sm font-semibold text-slate-800 leading-tight mb-2 italic">
                              "{log.description}"
                            </p>

                            {log.changes &&
                              Object.keys(log.changes).length > 0 && (
                                <button
                                  onClick={() =>
                                    setExpandedId(isExpanded ? null : log.id)
                                  }
                                  className="flex items-center gap-1 text-[10px] font-bold text-blue-600 hover:underline"
                                >
                                  {isExpanded
                                    ? "Hide Details"
                                    : `Show ${Object.keys(log.changes).length} Technical Changes`}
                                </button>
                              )}
                          </div>
                        </div>

                        {isExpanded && log.changes && (
                          <div className="bg-slate-50 border-t border-slate-100 p-4 space-y-2 animate-in slide-in-from-top-1">
                            {Object.entries(log.changes).map(
                              ([key, val]: [string, any]) => (
                                <div
                                  key={key}
                                  className="grid grid-cols-12 items-center gap-2 text-[11px]"
                                >
                                  <span className="col-span-3 font-bold text-slate-400 text-right truncate">
                                    {formatKey(key)}
                                  </span>
                                  <div className="col-span-9 flex items-center gap-2 bg-white p-1.5 rounded border border-slate-200">
                                    <span className="text-slate-400 line-through truncate">
                                      {resolveValue(val.from, val.from_name)}
                                    </span>
                                    <ArrowRight
                                      size={10}
                                      className="text-slate-300 shrink-0"
                                    />
                                    <span className="text-slate-700 font-bold truncate">
                                      {resolveValue(val.to, val.to_name)}
                                    </span>
                                  </div>
                                </div>
                              ),
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Pagination Controls */}
            {hasMore && (
              <div className="pt-4 pb-8 flex justify-center">
                <button
                  onClick={handleLoadMore}
                  disabled={loading}
                  className="flex items-center gap-2 px-6 py-2.5 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm active:scale-95 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={14} /> Loading...
                    </>
                  ) : (
                    <>
                      <MousePointerClick size={14} /> Load Older Activity
                    </>
                  )}
                </button>
              </div>
            )}

            {!hasMore && logs.length > 0 && (
              <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest pb-8">
                End of Activity Feed
              </p>
            )}

            {logs.length === 0 && (
              <div className="text-center py-20">
                <AlertCircle
                  className="mx-auto text-slate-200 mb-2"
                  size={48}
                />
                <p className="text-slate-400 font-medium">
                  No activity found for this period.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Activity;
