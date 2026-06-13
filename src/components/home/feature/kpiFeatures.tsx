import React, { useEffect, useState } from "react";
import {
  Users,
  Clock,
  Trophy,
  Zap,
  ArrowUpRight,
  Target,
  MousePointerClick,
  Loader2,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { KpiCard } from "../ui/kpi-card";
import { useSession } from "@/packages/auth2/client/authentication/sessionContext";
import { useApiContext } from "@/packages/apiServices/apiContext";
import { apiPaths } from "../urls";
import { useToast } from "@/components/ui/use-toast";

type ApiDataRow = {
  actionable_leads: number;
  new_leads_ready: number;
  touched_leads_today: number;
  qualified_leads_today: number;
  engagement_leads_today: number;
  won_today: number;
  lost_today: number;
  daily_contact_to_qualified_pct: number;
  daily_engagement_pct: number;
  daily_win_rate_pct: number;
};

export default function KpiFeature() {
  const { callApi } = useApiContext();
  const { user } = useSession();
  const { toast } = useToast();

  const [data, setData] = useState<ApiDataRow | null>(null);
  const [loading, setLoading] = useState(true);

  const userName = user?.first_name || "User";

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const result = await callApi({
          method: "GET",
          server: "BACKEND",
          endpoint: apiPaths.HOME_DASHBOARD_KPI,
        });

        if (result?.success) {
          setData(result.data);
        }
      } catch (error) {
        console.error("Error:", error);
        toast({
          title: "Error",
          variant: "destructive",
          description: "Failed to load lead analytics.",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [callApi, toast]);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-4 md:space-y-6 p-4 md:p-0">
      {/* 1. WELCOME HERO SECTION */}
      <section className="relative overflow-hidden rounded-2xl md:rounded-3xl border bg-background p-5 md:p-8 shadow-sm">
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-3 text-center lg:text-left">
            <Badge
              variant="secondary"
              className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
            >
              Sales Performance
            </Badge>
            <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl">
              Welcome, {userName}! 👋
            </h1>
            <p className="text-muted-foreground text-base md:text-lg max-w-2xl">
              You have{" "}
              <span className="font-semibold text-foreground">
                {data?.actionable_leads ?? 0} actionable leads
              </span>{" "}
              waiting. Let&apos;s hit that daily goal!
            </p>
          </div>

          {/* Metrics Pills - Optimized for small screens */}
          <div className="flex w-full lg:w-auto items-center justify-center gap-4 bg-muted/50 p-4 md:p-6 rounded-xl md:rounded-2xl border">
            <div className="text-center px-2">
              <p className="text-2xl md:text-3xl font-bold">
                {data?.touched_leads_today ?? 0}
              </p>
              <p className="text-[10px] md:text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                Touched
              </p>
            </div>
            <div className="h-8 md:h-10 w-px bg-border" />
            <div className="text-center px-2">
              <p className="text-2xl md:text-3xl font-bold text-muted-foreground/50">
                {data?.won_today ?? 0}
              </p>
              <p className="text-[10px] md:text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                Closed
              </p>
            </div>
          </div>
        </div>

        {/* Background decoration - smaller on mobile */}
        <div className="absolute -right-10 -top-10 h-32 w-32 md:h-64 md:w-64 rounded-full bg-blue-500/5 blur-2xl md:blur-3xl" />
      </section>

      {/* 2. PRIMARY KPI GRID - 1 col on mobile, 2 on tablet, 4 on desktop */}
      <section className="grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Actionable Leads"
          value={data?.actionable_leads ?? 0}
          icon={Users}
          description="Immediate backlog"
          trend="up"
        />
        <KpiCard
          title="Ready to Contact"
          value={data?.new_leads_ready ?? 0}
          icon={MousePointerClick}
          description="New available leads"
        />
        <KpiCard
          title="Qualified Today"
          value={data?.qualified_leads_today ?? 0}
          icon={Clock}
          description="Qualified lead count"
        />
        <KpiCard
          title="Engagement"
          value={data?.engagement_leads_today ?? 0}
          icon={Trophy}
          description="Engagement count for today"
        />
      </section>

      {/* 3. SECONDARY METRICS & RATIOS - Stacked on mobile */}
      <section className="grid gap-3 md:gap-4 grid-cols-1 md:grid-cols-3">
        <Card className="flex flex-row items-center p-4 md:p-6 gap-4">
          <div className="p-2 md:p-3 bg-orange-100 dark:bg-orange-900/30 rounded-lg md:rounded-xl shrink-0">
            <Target className="h-5 w-5 md:h-6 md:w-6 text-orange-600" />
          </div>
          <div className="min-w-0">
            <p className="text-xs md:text-sm font-medium text-muted-foreground truncate">
              Contact-to-Qualified
            </p>
            <p className="text-xl md:text-2xl font-bold">
              {data?.daily_contact_to_qualified_pct ?? 0}%
            </p>
          </div>
        </Card>

        <Card className="flex flex-row items-center p-4 md:p-6 gap-4">
          <div className="p-2 md:p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg md:rounded-xl shrink-0">
            <Zap className="h-5 w-5 md:h-6 md:w-6 text-blue-600" />
          </div>
          <div className="min-w-0">
            <p className="text-xs md:text-sm font-medium text-muted-foreground truncate">
              Lead-to-Meeting
            </p>
            <p className="text-xl md:text-2xl font-bold">
              {data?.daily_engagement_pct ?? 0}%
            </p>
          </div>
        </Card>

        <Card className="flex flex-row items-center p-4 md:p-6 gap-4 border-dashed border-2 bg-transparent">
          <div className="p-2 md:p-3 bg-secondary rounded-lg md:rounded-xl shrink-0">
            <ArrowUpRight className="h-5 w-5 md:h-6 md:w-6 text-muted-foreground" />
          </div>
          <div className="min-w-0">
            <p className="text-xs md:text-sm border-green-400 font-medium text-muted-foreground truncate">
              Win Rate
            </p>
            <p className="text-xl md:text-2xl font-bold">
              {data?.daily_win_rate_pct ?? 0}%
            </p>
          </div>
        </Card>
      </section>
    </div>
  );
}
