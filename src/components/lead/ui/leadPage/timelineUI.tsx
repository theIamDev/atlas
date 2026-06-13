"use client";

import React from "react";
import {
  Plus,
  Mail,
  Check,
  Edit,
  User,
  MessageSquare,
  ArrowRight,
} from "lucide-react";
import Avataar from "./avataar";

// --- Types ---
interface ChangeValue {
  from?: string | number | null;
  to: string | number;
  from_name?: string;
  to_name?: string;
}

interface TimelineEvent {
  id: string | number;
  activity_type: string;
  created_at: string;
  created_by_name: string;
  description: string;
  changes?: Record<string, ChangeValue>;
}

interface TimelineUIProps {
  groupedEvents: Record<string, TimelineEvent[]>;
  activeMonth: string;
  monthRefs: React.MutableRefObject<Record<string, HTMLElement>>;
  timelineLineRef: React.RefObject<HTMLDivElement | null>;
  firstEventRef: React.RefObject<HTMLDivElement | null>;
  lastEventRef: React.RefObject<HTMLDivElement | null>;
  formatDate: (date: string) => string;
}

const EVENT_STYLES: Record<string, { icon: any; color: string; bg: string }> = {
  "Lead Creation": {
    icon: Plus,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  "Lead Assigned": { icon: User, color: "text-blue-600", bg: "bg-blue-50" },
  "Lead Updated": { icon: Check, color: "text-amber-600", bg: "bg-amber-50" },
  "User Comment": {
    icon: MessageSquare,
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
  "Lead Edited": { icon: Edit, color: "text-slate-600", bg: "bg-slate-50" },
};

const getFieldLabel = (key: string) => {
  const labels: Record<string, string> = {
    lead_status_id: "status",
    assigned_to: "owner",
    lead_stage_id: "stage",
  };
  return labels[key] || key.replace(/_/g, " ");
};

const TimelineUI: React.FC<TimelineUIProps> = ({
  groupedEvents,
  activeMonth,
  monthRefs,
  timelineLineRef,
  firstEventRef,
  lastEventRef,
  formatDate,
}) => {
  return (
    // Removed fixed heights and overflow-y to prevent internal scrollbars
    <div className="relative w-full overflow-x-hidden pb-10">
      {/* Sticky Month Header */}
      {activeMonth && (
        <div className="sticky top-0 z-30 flex justify-center py-4 pointer-events-none">
          <div className="bg-white/95 backdrop-blur-sm border border-slate-200 px-3 py-1 rounded-full shadow-sm text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            {activeMonth}
          </div>
        </div>
      )}

      {/* Vertical Axis Line */}
      <div
        ref={timelineLineRef}
        className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-slate-100"
      />

      <div className="flex flex-col gap-8 mt-2">
        {Object.entries(groupedEvents).map(([monthYear, events], gIdx) => (
          <div
            key={monthYear}
            id={monthYear}
            ref={(el) => {
              if (el) monthRefs.current[monthYear] = el;
            }}
            className="flex flex-col gap-8"
          >
            {events.map((event, index) => {
              const config = EVENT_STYLES[event.activity_type] || {
                icon: Mail,
                color: "text-slate-400",
                bg: "bg-slate-50",
              };
              const Icon = config.icon;
              const isFirst = index === 0 && gIdx === 0;
              const isLast =
                index === events.length - 1 &&
                gIdx === Object.keys(groupedEvents).length - 1;

              return (
                <div
                  key={event.id || index}
                  ref={isFirst ? firstEventRef : isLast ? lastEventRef : null}
                  className="group relative flex gap-4 items-start px-3 md:px-5"
                >
                  {/* Small Activity Node */}
                  <div className="relative z-10 shrink-0 mt-1">
                    <div
                      className={`flex items-center justify-center w-6 h-6 rounded-full ring-4 ring-white shadow-sm ${config.bg} ${config.color}`}
                    >
                      <Icon size={12} strokeWidth={3} />
                    </div>
                  </div>

                  {/* Chat Box Container */}
                  <div className="flex-1 min-w-0">
                    {/* Compact Header */}
                    <div className="flex items-center gap-2 mb-1.5 ml-1">
                      {/* Micro Letter Avatar (20px) */}
                      <div className="size-5 rounded-full shrink-0 bg-slate-200 flex items-center justify-center border border-slate-300/50">
                        <span className="text-[10px] leading-none font-black text-slate-600 select-none">
                          {(event.created_by_name || "U")
                            .trim()
                            .charAt(0)
                            .toUpperCase()}
                        </span>
                      </div>

                      <span className="text-xs font-bold text-slate-700 truncate max-w-[120px]">
                        {event.created_by_name}
                      </span>

                      <span className="text-[9px] font-bold text-slate-300 uppercase tracking-tight whitespace-nowrap">
                        • {event.activity_type}
                      </span>

                      <time className="ml-auto text-[9px] font-medium text-slate-400 tabular-nums whitespace-nowrap">
                        {formatDate(event.created_at)}
                      </time>
                    </div>

                    {/* Chat Bubble */}
                    <div className="bg-white border border-slate-100 rounded-tr-xl rounded-b-xl p-3 shadow-sm hover:border-slate-200 transition-colors">
                      <p className="text-sm text-slate-600 leading-snug break-words">
                        {event.description}
                      </p>

                      {/* Change Log inside bubble */}
                      {event.changes &&
                        Object.keys(event.changes).length > 0 && (
                          <div className="mt-3 pt-3 border-t border-slate-50 flex flex-col gap-2">
                            {Object.entries(event.changes).map(([key, val]) => (
                              <div
                                key={key}
                                className="flex items-center gap-3 text-[10px]"
                              >
                                <span className="font-bold text-slate-400 uppercase w-14 shrink-0">
                                  {getFieldLabel(key)}
                                </span>
                                <div className="flex items-center gap-2 overflow-hidden">
                                  {val.from && (
                                    <>
                                      <span className="text-slate-300 line-through truncate max-w-[80px]">
                                        {String(val.from_name || val.from)}
                                      </span>
                                      <ArrowRight
                                        size={10}
                                        className="text-slate-200"
                                      />
                                    </>
                                  )}
                                  <span className="text-blue-600 font-bold truncate">
                                    {String(val.to_name || val.to)}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimelineUI;
