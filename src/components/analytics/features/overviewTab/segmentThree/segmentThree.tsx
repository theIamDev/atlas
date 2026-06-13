"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
} from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  Info,
  Target,
  ShieldCheck,
  Trash2,
  Activity,
  RefreshCw,
  History,
  ExternalLink,
} from "lucide-react";

import { useApiContext } from "@/packages/apiServices/apiContext";
import { apiPaths } from "@/components/analytics/urls";

// --- Types ---

type OutcomeType = "won" | "lost" | "invalid";

interface OutcomeData {
  type: OutcomeType;
  count: number;
}

// --- Theme Mapping ---

const OUTCOME_THEME: Record<
  OutcomeType,
  { label: string; color: string; icon: React.ReactNode; statusId: number }
> = {
  won: {
    label: "Closed - Won",
    color: "hsl(var(--primary))",
    icon: <Target className="h-4 w-4 text-emerald-500" />,
    statusId: 13,
  },
  lost: {
    label: "Closed - Lost",
    color: "hsl(var(--destructive))",
    icon: <Trash2 className="h-4 w-4 text-rose-500" />,
    statusId: 14,
  },
  invalid: {
    label: "Invalid / Spam",
    color: "hsl(var(--muted-foreground))",
    icon: <ShieldCheck className="h-4 w-4 text-slate-500" />,
    statusId: 15,
  },
};

export function SegmentThree() {
  const { callApi } = useApiContext();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [rawData, setRawData] = useState<OutcomeData[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [lastRefreshed, setLastRefreshed] = useState<string>("");

  const fetchOutcomes = async () => {
    setLoading(true);
    try {
      const endpoint = `${apiPaths.CONVERSION_DISTRIBUTION}?${searchParams.toString()}`;
      const response = await callApi({
        method: "GET",
        server: "BACKEND",
        endpoint,
      });
      if (response?.success) {
        setRawData(response.data);
        setLastRefreshed(
          new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        );
      }
    } catch (err) {
      console.error("Outcome Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOutcomes();
  }, [searchParams]);

  /**
   * Navigation Helper: Merges current dashboard filters with specific status IDs
   */
  const handleNavigateToLeads = (statusId: number | string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", "1");
    params.set("per_page", "20");
    params.set("status", statusId.toString());

    const url = `/lead?${params.toString()}`;
    window.open(url, "_blank");
  };

  const stats = useMemo(() => {
    const total = rawData.reduce((acc, curr) => acc + curr.count, 0);
    const won = rawData.find((d) => d.type === "won")?.count || 0;
    const invalid = rawData.find((d) => d.type === "invalid")?.count || 0;
    return {
      total,
      winRate: total > 0 ? Math.round((won / (total - invalid)) * 100) : 0,
      cleanliness:
        total > 0 ? Math.round(((total - invalid) / total) * 100) : 0,
    };
  }, [rawData]);

  const chartData = useMemo(() => {
    return rawData.map((item) => ({
      ...item,
      name: OUTCOME_THEME[item.type]?.label || "Unknown",
      fill: OUTCOME_THEME[item.type]?.color || "hsl(var(--muted))",
      statusId: OUTCOME_THEME[item.type]?.statusId,
    }));
  }, [rawData]);

  if (loading && rawData.length === 0)
    return <Skeleton className="h-[450px] w-full" />;

  return (
    <Card className="w-full h-full flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="space-y-1">
          <CardTitle className="text-xl flex items-center gap-2">
            Outcome Distribution
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                </TooltipTrigger>
                <TooltipContent className="max-w-[280px] p-3">
                  <p className="text-xs leading-relaxed">
                    Visualizes terminal lead statuses. Click any segment or list
                    item to view specific leads.
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </CardTitle>
          <CardDescription>
            Final state analysis of processed leads
          </CardDescription>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={fetchOutcomes}
          disabled={loading}
          className="h-8 border-dashed"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
          />
        </Button>
      </CardHeader>

      <CardContent className="flex-1 pb-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center h-full">
          {/* Chart Section */}
          <div className="relative h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="count"
                  onClick={(data) => handleNavigateToLeads(data.statusId)}
                  stroke="none"
                  className="cursor-pointer focus:outline-none"
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.fill}
                      className="hover:opacity-80 transition-opacity"
                      onMouseEnter={() => setActiveIndex(index)}
                      onMouseLeave={() => setActiveIndex(null)}
                      opacity={
                        activeIndex === null || activeIndex === index ? 1 : 0.4
                      }
                    />
                  ))}
                </Pie>
                <RechartsTooltip
                  content={({ active, payload }) => {
                    if (active && payload?.[0]) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-popover border px-3 py-2 rounded-lg shadow-md text-xs font-bold text-popover-foreground">
                          <div className="flex items-center gap-2">
                            <span>
                              {data.name}: {data.count}
                            </span>
                            <ExternalLink className="h-3 w-3 opacity-50" />
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-bold tracking-tight">
                {stats.total}
              </span>
              <span className="text-[10px] uppercase text-muted-foreground font-black tracking-widest">
                Total
              </span>
            </div>
          </div>

          {/* Stats Breakdown */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3">
              <div className="flex justify-between items-center p-3 rounded-xl bg-muted/30 border border-transparent">
                <span className="text-xs font-medium text-muted-foreground flex items-center gap-2">
                  <Target className="h-4 w-4 text-emerald-500" /> Win Rate
                </span>
                <span className="text-sm font-bold">{stats.winRate}%</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-xl bg-muted/30 border border-transparent">
                <span className="text-xs font-medium text-muted-foreground flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-blue-500" /> Quality
                </span>
                <span className="text-sm font-bold">{stats.cleanliness}%</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {chartData.map((d) => (
                <button
                  key={d.type}
                  onClick={() => handleNavigateToLeads(d.statusId)}
                  className="flex items-center justify-between px-2 py-1.5 rounded-lg hover:bg-muted/50 transition-colors group"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: d.fill }}
                    />
                    <span className="text-[11px] font-medium group-hover:text-primary transition-colors">
                      {d.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono font-bold text-muted-foreground">
                      {stats.total > 0
                        ? Math.round((d.count / stats.total) * 100)
                        : 0}
                      %
                    </span>
                    <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-40 transition-opacity" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between py-3 bg-muted/20 border-t mt-6 px-6">
        <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-tight">
          <History className="h-3 w-3" />
          Updated: {lastRefreshed || "---"}
        </div>
        <div className="flex items-center gap-1.5">
          <Activity className="h-3 w-3 text-emerald-500" />
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-tight">
            Live Status
          </span>
        </div>
      </CardFooter>
    </Card>
  );
}
