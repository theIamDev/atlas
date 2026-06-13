"use client";

import React, { useMemo, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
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
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Info,
  AlertTriangle,
  CheckCircle2,
  History,
  Zap,
  RefreshCw,
  Activity,
} from "lucide-react";

// --- API Imports ---
import { useApiContext } from "@/packages/apiServices/apiContext";
import { apiPaths } from "@/components/analytics/urls";

// --- Types ---
interface StageVelocityData {
  stage_name: string;
  average_days: number;
  stale_lead_count: number;
  total_leads_in_stage: number;
}

// --- Theme Helper ---
const getVelocityTheme = (days: number) => {
  if (days > 7)
    return {
      color: "hsl(var(--destructive))",
      label: "Stagnant",
      icon: <AlertTriangle className="h-4 w-4" />,
    };
  if (days >= 3)
    return {
      color: "#f59e0b", // Amber
      label: "Slowing",
      icon: <History className="h-4 w-4" />,
    };
  return {
    color: "#10b981", // Emerald
    label: "Healthy",
    icon: <CheckCircle2 className="h-4 w-4" />,
  };
};

export function SegmentTwo() {
  const { callApi } = useApiContext();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [velocityData, setVelocityData] = useState<StageVelocityData[]>([]);
  const [lastRefreshed, setLastRefreshed] = useState<string>("");

  const fetchVelocity = async () => {
    setLoading(true);
    try {
      const endpoint = `${apiPaths.STAGE_VELOCITY}?${searchParams.toString()}`;
      const response = await callApi({
        method: "GET",
        server: "BACKEND",
        endpoint,
      });
      if (response?.success && Array.isArray(response.data)) {
        setVelocityData(response.data);
        setLastRefreshed(
          new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        );
      }
    } catch (err) {
      console.error("Velocity Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVelocity();
  }, [searchParams]);

  // Bottleneck Logic: Identify stage with highest dwell time (excluding Nurture)
  const bottleneck = useMemo(() => {
    return [...velocityData]
      .filter((d) => d.stage_name !== "Nurture")
      .sort((a, b) => b.average_days - a.average_days)[0];
  }, [velocityData]);

  if (loading && velocityData.length === 0) {
    return <Skeleton className="h-[500px] w-full rounded-xl" />;
  }

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-6">
        <div className="space-y-1">
          <CardTitle className="text-xl flex items-center gap-2">
            Stage Velocity
            <TooltipProvider>
              <ShadTooltip>
                <TooltipTrigger asChild>
                  <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                </TooltipTrigger>
                <TooltipContent className="p-3 max-w-[250px]">
                  <p className="font-semibold mb-1 text-xs">
                    Velocity Calculation
                  </p>
                  <p className="text-[11px] text-muted-foreground leading-tight">
                    Measures average days leads stay in a stage. Stale leads are
                    those exceeding <strong>5 days</strong> without updates.
                  </p>
                </TooltipContent>
              </ShadTooltip>
            </TooltipProvider>
          </CardTitle>
          <CardDescription className="flex items-center gap-1.5">
            <Zap
              className={`h-3.5 w-3.5 ${bottleneck ? "text-amber-500 fill-amber-500" : "text-muted-foreground"}`}
            />
            Primary Bottleneck:{" "}
            <span className="font-bold text-foreground">
              {bottleneck?.stage_name || "None Detected"}
            </span>
          </CardDescription>
        </div>

        <div className="flex items-center gap-2">
          {/* Global Sync Indicator */}
          <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] font-bold uppercase tracking-tight">
              Live Sync
            </span>
          </div>

          <Button
            variant="outline"
            size="sm"
            className="h-8 px-3 text-xs gap-2 border-dashed"
            onClick={fetchVelocity}
            disabled={loading}
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
            />
            <span className="hidden xs:inline">Refresh</span>
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        {/* Color Legend */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 mb-8 border-b pb-6">
          <div className="flex items-center gap-2">
            <div className="h-2 w-4 rounded-sm bg-[#10b981]" />
            <span className="text-[10px] font-bold uppercase text-muted-foreground">
              Healthy (&lt;3d)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-4 rounded-sm bg-[#f59e0b]" />
            <span className="text-[10px] font-bold uppercase text-muted-foreground">
              Slowing (3-7d)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-4 rounded-sm bg-[hsl(var(--destructive))]" />
            <span className="text-[10px] font-bold uppercase text-muted-foreground">
              Stagnant (&gt;7d)
            </span>
          </div>
        </div>

        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={velocityData}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                opacity={0.2}
              />
              <XAxis
                dataKey="stage_name"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fontWeight: 500 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11 }}
              />
              <Tooltip
                cursor={{ fill: "hsl(var(--muted))", opacity: 0.3 }}
                content={({ active, payload }) => {
                  if (active && payload?.length) {
                    const d = payload[0].payload as StageVelocityData;
                    const theme = getVelocityTheme(d.average_days);
                    return (
                      <div className="bg-popover border p-3 rounded-lg shadow-xl text-xs min-w-[160px]">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-bold text-sm">
                            {d.stage_name}
                          </span>
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-muted uppercase">
                            {d.total_leads_in_stage} Leads
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">
                              Avg. Dwell:
                            </span>
                            <span
                              className="font-bold"
                              style={{ color: theme.color }}
                            >
                              {d.average_days} Days
                            </span>
                          </div>
                          <div className="flex justify-between text-destructive font-medium border-t pt-1 mt-1">
                            <span>Stale Leads:</span>
                            <span>{d.stale_lead_count}</span>
                          </div>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <ReferenceLine
                y={7}
                stroke="hsl(var(--destructive))"
                strokeDasharray="4 4"
                opacity={0.6}
              />
              <Bar dataKey="average_days" radius={[4, 4, 0, 0]} barSize={40}>
                {velocityData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={getVelocityTheme(entry.average_days).color}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Actionable Status Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-8">
          {velocityData
            .filter((d) => d.average_days > 5)
            .slice(0, 6)
            .map((stage) => {
              const theme = getVelocityTheme(stage.average_days);
              return (
                <div
                  key={stage.stage_name}
                  className="flex items-center justify-between p-3 border rounded-lg bg-card/50 hover:bg-card transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="p-2 rounded-md"
                      style={{
                        backgroundColor: `${theme.color}15`,
                        color: theme.color,
                      }}
                    >
                      {theme.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase text-muted-foreground tracking-tight">
                        {stage.stage_name}
                      </p>
                      <p className="text-sm font-bold">
                        {stage.stale_lead_count} Stale
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-mono font-bold text-muted-foreground">
                      {stage.average_days}d avg
                    </p>
                  </div>
                </div>
              );
            })}
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between py-3 bg-muted/30 border-t mt-4 px-6">
        <div className="flex items-center gap-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
          <History className="h-3 w-3" />
          Last Synced: {lastRefreshed || "---"}
        </div>
        <div className="flex items-center gap-2 text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
          <Activity className="h-3 w-3 text-emerald-500" />
          System:{" "}
          <span className="text-foreground font-bold italic">
            Velocity Tracking Active
          </span>
        </div>
      </CardFooter>
    </Card>
  );
}
