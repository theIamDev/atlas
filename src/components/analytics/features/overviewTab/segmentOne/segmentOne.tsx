"use client";

import React, { useMemo, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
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
  Tooltip as ShadTooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Info,
  ArrowDown,
  History,
  Activity,
  RefreshCw,
  Layers,
  ExternalLink,
} from "lucide-react";

import { useApiContext } from "@/packages/apiServices/apiContext";
import { apiPaths } from "@/components/analytics/urls";

interface StatusData {
  id: number;
  name: string;
  count: number;
}

interface StageData {
  id: number;
  name: string;
  total: number;
  statuses: StatusData[];
}

const transformForChart = (stages: StageData[]) => {
  if (!stages || stages.length === 0) return [];

  return stages.map((stage, index) => {
    let conversion = 0;

    if (index > 0) {
      const prevStage = stages[index - 1];
      conversion =
        prevStage.total > 0
          ? Math.round((stage.total / prevStage.total) * 100)
          : 0;
    }

    const statusQuery = stage.statuses?.map((s) => s.id).join(",") || "";

    return {
      name: stage.name,
      value: stage.total,
      displayValue: stage.total === 0 ? 0.5 : stage.total,
      conversion: `${conversion}%`,
      statuses: stage.statuses || [],
      statusQuery,
      fill:
        stage.total === 0
          ? "hsl(var(--muted))"
          : `hsl(var(--primary) / ${1 - index * 0.12})`,
    };
  });
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload?.[0]) {
    const data = payload[0].payload;
    return (
      <div className="bg-popover border border-border text-popover-foreground p-3 rounded-md shadow-xl text-xs min-w-[200px]">
        <div className="flex items-center gap-2 border-b pb-2 mb-2">
          <Layers className="h-3.5 w-3.5 text-primary" />
          <p className="font-bold text-sm">{data.name}</p>
        </div>
        <div className="space-y-1.5">
          {data.statuses.length > 0 ? (
            data.statuses.map((s: StatusData) => (
              <div
                key={s.id}
                className="flex justify-between items-center gap-4"
              >
                <span className="text-muted-foreground">{s.name}</span>
                <span className="font-mono font-semibold">{s.count}</span>
              </div>
            ))
          ) : (
            <p className="text-[10px] italic text-muted-foreground">
              No active statuses
            </p>
          )}
          <div className="flex justify-between items-center pt-2 border-t font-bold text-primary mt-1">
            <span>Stage Total</span>
            <span>{data.value}</span>
          </div>
        </div>
        <p className="mt-2 text-[10px] text-muted-foreground flex items-center gap-1 italic">
          <ExternalLink className="h-2.5 w-2.5" /> Click to view filtered leads
        </p>
      </div>
    );
  }
  return null;
};

export function SegmentOne() {
  const { callApi } = useApiContext();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [rawStats, setRawStats] = useState<StageData[]>([]);
  const [lastRefreshed, setLastRefreshed] = useState<string>("");

  const fetchStats = async () => {
    setLoading(true);
    try {
      const endpoint = `${apiPaths.STAGE_PIPELINE}${searchParams.toString() ? `?${searchParams.toString()}` : ""}`;
      const response = await callApi({
        method: "GET",
        server: "BACKEND",
        endpoint,
      });
      if (response?.success && Array.isArray(response.data)) {
        setRawStats(response.data);
        setLastRefreshed(
          new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        );
      }
    } catch (err) {
      console.error("Pipeline Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, [searchParams]);

  const chartData = useMemo(() => transformForChart(rawStats), [rawStats]);
  const grandTotal = useMemo(
    () => rawStats.reduce((acc, curr) => acc + curr.total, 0),
    [rawStats],
  );

  /**
   * Constructs the URL by merging global search params (date, user, etc)
   * with the specific status IDs of the clicked stage.
   */
  const handleNavigateToLeads = (statusQuery: string) => {
    if (!statusQuery) return;

    // Create a new URLSearchParams instance from the current browser params
    const params = new URLSearchParams(searchParams.toString());

    // Set/Override specific pagination and status filters
    params.set("page", "1");
    params.set("per_page", "20");
    params.set("status", statusQuery);

    const url = `/lead?${params.toString()}`;
    window.open(url, "_blank");
  };

  if (loading && rawStats.length === 0)
    return (
      <Card className="w-full">
        <div className="p-8 space-y-4">
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-[400px] w-full rounded-xl" />
        </div>
      </Card>
    );

  return (
    <Card className="w-full border-none shadow-none lg:border lg:shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="space-y-1">
          <CardTitle className="text-xl flex items-center gap-2">
            Sales Funnel
            <TooltipProvider>
              <ShadTooltip>
                <TooltipTrigger asChild>
                  <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                </TooltipTrigger>
                <TooltipContent className="max-w-[280px] p-3">
                  <p className="text-xs">
                    Pipeline view. Click any stage to open leads in a new tab.
                    <strong> Filters from your dashboard are preserved.</strong>
                  </p>
                </TooltipContent>
              </ShadTooltip>
            </TooltipProvider>
          </CardTitle>
          <CardDescription>
            Pipeline volume and conversion efficiency
          </CardDescription>
        </div>

        <Button
          variant="outline"
          size="sm"
          className="h-8 border-dashed gap-2"
          onClick={fetchStats}
          disabled={loading}
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
          />
          <span className="hidden xs:inline">Sync Pipeline</span>
        </Button>
      </CardHeader>

      <CardContent className="pt-6">
        {chartData.length > 0 ? (
          <>
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  layout="vertical"
                  margin={{ top: 5, right: 60, left: 10, bottom: 5 }}
                >
                  <XAxis type="number" hide />
                  <YAxis
                    dataKey="name"
                    type="category"
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fontSize: 12,
                      fontWeight: 600,
                      fill: "hsl(var(--muted-foreground))",
                    }}
                    width={110}
                  />
                  <Tooltip
                    content={<CustomTooltip />}
                    cursor={{ fill: "hsl(var(--muted))", opacity: 0.1 }}
                  />
                  <Bar
                    dataKey="displayValue"
                    radius={[0, 4, 4, 0]}
                    barSize={38}
                    className="cursor-pointer"
                    onClick={(data) => handleNavigateToLeads(data.statusQuery)}
                  >
                    {chartData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.fill}
                        className="hover:brightness-90 transition-all"
                      />
                    ))}
                    <LabelList
                      dataKey="value"
                      position="right"
                      style={{
                        fontSize: "11px",
                        fontWeight: "800",
                        fill: "hsl(var(--foreground))",
                        pointerEvents: "none",
                      }}
                      formatter={(val: number) => (val === 0 ? "0" : val)}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mt-8">
              {chartData.map((stage, i) => (
                <button
                  key={stage.name}
                  onClick={() => handleNavigateToLeads(stage.statusQuery)}
                  disabled={stage.value === 0}
                  className={`relative flex flex-col items-center p-3 rounded-xl border transition-all text-center group ${
                    stage.value === 0
                      ? "bg-muted/10 opacity-60 cursor-not-allowed"
                      : "bg-card shadow-sm hover:border-primary hover:ring-1 hover:ring-primary/20 cursor-pointer"
                  }`}
                >
                  <span className="text-[9px] font-black uppercase text-muted-foreground tracking-tighter mb-1 truncate w-full group-hover:text-primary transition-colors">
                    {stage.name}
                  </span>
                  <span
                    className={`text-lg font-bold ${stage.value === 0 ? "text-muted-foreground" : "text-foreground"}`}
                  >
                    {stage.value}
                  </span>

                  {i < chartData.length - 1 && (
                    <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 bg-background border rounded-full p-0.5 shadow-sm pointer-events-none">
                      <ArrowDown className="h-2.5 w-2.5 -rotate-90 text-muted-foreground" />
                    </div>
                  )}

                  {i > 0 && (
                    <Badge
                      variant={stage.value === 0 ? "outline" : "secondary"}
                      className="mt-2 text-[9px] px-1 py-0 font-mono"
                    >
                      {stage.conversion}
                    </Badge>
                  )}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="h-[300px] flex flex-col items-center justify-center text-muted-foreground border border-dashed rounded-xl bg-muted/5">
            <Activity className="h-8 w-8 opacity-20 mb-2" />
            <p className="text-sm font-medium">No pipeline data found</p>
          </div>
        )}
      </CardContent>

      <CardFooter className="flex items-center justify-between py-3 bg-muted/20 border-t mt-4 px-6">
        <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
          <History className="h-3 w-3" />
          {lastRefreshed || "WAITING"}
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[9px] font-black uppercase">Active Flow</span>
          </div>
          <span className="text-[10px] font-bold text-foreground bg-secondary px-2 py-0.5 rounded">
            {grandTotal} TOTAL
          </span>
        </div>
      </CardFooter>
    </Card>
  );
}
