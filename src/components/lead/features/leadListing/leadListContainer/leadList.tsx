"use client";

import React, { useEffect, useState, useMemo, useCallback } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import {
  RefreshCw,
  Users,
  CheckCircle2,
  X,
  Database,
  Download,
  FileSpreadsheet,
} from "lucide-react";
import LeadExport from "./leadExport";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/icons";
import { useToast } from "@/components/ui/use-toast";

import LeadTableContainer from "./leadTableContainer";
import LeadCardContainer from "./leadCardContainer";

import { useScreenSizeContext } from "@/packages/responsiveLib/useResponsive";
import { useApiContext } from "@/packages/apiServices/apiContext";
import { cn } from "@/packages/tailwindClassnameMergeLib";

import {
  DefaultLeadsResponse,
  DEFAULTURL,
  get_favourite_leads,
  LeadsResponse,
  Lead,
} from "@/components/lead/features/leadObject";
import { apiPaths } from "@/components/lead/urls";
import { useSession } from "@/packages/auth2/client/authentication/sessionContext";
import ACCESS from "@/global/roles";

interface LeadListProps {
  setSelectedLeads: React.Dispatch<React.SetStateAction<number[]>>;
  selectedLeads: number[];
  isLoading: boolean;
  setIsLoading: (val: boolean) => void;
  showFavourites: boolean;
  setLeadResponse: (res: LeadsResponse) => void;
}

const LeadList: React.FC<LeadListProps> = ({
  setSelectedLeads,
  selectedLeads,
  setIsLoading,
  showFavourites,
  setLeadResponse,
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const { callApi } = useApiContext();
  const { viewMode } = useScreenSizeContext();
  const { user, hasUserAccess } = useSession();

  const DEFAULTURL = "?page=1&per_page=20&user=" + user?.id;

  const [leads, setLeads] = useState<Lead[]>([]);
  const [pagination, setPagination] = useState(
    DefaultLeadsResponse.meta.pagination,
  );
  const [isFetching, setIsFetching] = useState(false);
  const query = searchParams.toString();

  const fetchLeads = useCallback(async () => {
    const isRootPath = pathname === "/lead" || pathname === "/lead/";

    if (!query && isRootPath) {
      router.replace(DEFAULTURL);
      return;
    }

    if (isFetching) return;

    setIsFetching(true);
    setIsLoading(true);

    try {
      const result = await callApi<LeadsResponse>({
        method: "GET",
        server: "BACKEND",
        endpoint: `${apiPaths.LEAD_V1}?${query}`,
      });

      if (!result?.data) {
        setLeads([]);
        setPagination({
          ...DefaultLeadsResponse.meta.pagination,
          total_items: 0,
        });
        return;
      }

      setLeadResponse(result);
      setPagination(
        result.meta.pagination || DefaultLeadsResponse.meta.pagination,
      );

      // Apply favorites filter locally if required, otherwise use hydrated backend data
      const dataToSet = showFavourites
        ? get_favourite_leads(result)
        : result.data;
      setLeads(Array.isArray(dataToSet) ? dataToSet : []);
    } catch (error) {
      toast({
        title: "Database Error",
        description:
          "Could not sync with the Lead server. Please check your connection.",
        variant: "destructive",
      });
    } finally {
      setIsFetching(false);
      setIsLoading(false);
    }
  }, [
    searchParams,
    showFavourites,
    callApi,
    setIsLoading,
    setLeadResponse,
    toast,
    router,
    pathname,
  ]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  /**
   * PAGINATION & SELECTION
   */
  const handlePageChange = useCallback(
    (page: number) => {
      const params = new URLSearchParams(searchParams);
      params.set("page", page.toString());
      router.push(`${pathname}?${params.toString()}`);
    },
    [searchParams, pathname, router],
  );

  const handleToggleLeadSelection = useCallback(
    (id: number) => {
      setSelectedLeads((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
      );
    },
    [setSelectedLeads],
  );

  const selectAll = useMemo(
    () =>
      leads.length > 0 &&
      leads.every((l) => selectedLeads.includes(parseInt(l.id))),
    [leads, selectedLeads],
  );

  /**
   * RENDERERS
   */
  const EmptyState = () => (
    <div className="flex flex-col items-center justify-center py-20 bg-slate-50/50 border-2 border-dashed border-slate-200 rounded-3xl mt-4 animate-in fade-in zoom-in-95">
      <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4">
        <Database className="h-8 w-8 text-slate-300" />
      </div>
      <h3 className="text-lg font-bold text-slate-900">No leads discovered</h3>
      <p className="text-slate-500 text-sm mt-1 mb-6 text-center max-w-xs">
        Try clearing your filters or refreshing the database overview.
      </p>
      <Button
        onClick={() => fetchLeads()}
        variant="outline"
        className="rounded-xl font-bold bg-white"
      >
        <RefreshCw className="h-4 w-4 mr-2" />
        Sync Database
      </Button>
    </div>
  );

  return (
    <div className="w-full flex flex-col gap-6">
      {/* ACTION HEADER */}
      <header className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 bg-white border border-slate-200 rounded-2xl shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-tighter text-slate-400">
              Total Leads in Pipeline
            </p>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black text-slate-900 leading-none">
                {(pagination?.total_items || 0).toLocaleString()}
              </h2>
              <Badge
                variant="secondary"
                className="h-5 text-[9px] font-bold uppercase tracking-wider"
              >
                {showFavourites ? "Filtered: Starred" : "Full Database"}
              </Badge>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* SELECTION CHIP */}
          {selectedLeads.length > 0 && (
            <div className="flex items-center gap-1 bg-slate-900 text-white pl-3 pr-1 py-1 rounded-xl shadow-lg transition-all">
              <span className="text-xs font-bold mr-2">
                {selectedLeads.length} Selected
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedLeads([])}
                className="h-6 w-6 hover:bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          )}

          {/* EXPORT BUTTON */}
          {hasUserAccess(ACCESS.ADMIN) && (
            <LeadExport totalCount={pagination?.total_items || 0} />
          )}

          {/* REFRESH BUTTON (Rotating Icon) */}
          <Button
            variant="outline"
            onClick={fetchLeads}
            disabled={isFetching}
            className="h-11 w-11 p-0 rounded-xl border-slate-200 hover:bg-slate-50 flex items-center justify-center"
            title="Refresh Database"
          >
            <RefreshCw
              className={cn(
                "h-4 w-4 text-slate-600",
                isFetching && "animate-spin text-indigo-600",
              )}
            />
          </Button>
        </div>
      </header>

      <main className="relative min-h-[400px]">
        {isFetching && (
          <div className="absolute inset-0 z-30 flex items-center justify-center bg-white/60 backdrop-blur-sm rounded-2xl animate-in fade-in">
            <div className="bg-white p-6 rounded-2xl shadow-2xl border border-slate-100 flex flex-col items-center">
              <Spinner className="h-10 w-10 text-indigo-600" />
              <p className="mt-4 text-sm font-bold text-slate-900">
                Fetching latest leads...
              </p>
            </div>
          </div>
        )}

        <div
          className={cn(
            "transition-all duration-300",
            isFetching && "grayscale opacity-50 pointer-events-none",
          )}
        >
          {!isFetching && leads.length === 0 ? (
            <EmptyState />
          ) : (
            <>
              {viewMode === "mobile" || viewMode === "tablet" ? (
                <LeadCardContainer
                  leads={leads}
                  hasLeads={true}
                  selectedLeads={selectedLeads}
                  handleToggleLeadSelection={handleToggleLeadSelection}
                  pagination={pagination}
                  onPageChange={handlePageChange}
                />
              ) : (
                <LeadTableContainer
                  leads={leads}
                  pagination={pagination}
                  onPageChange={handlePageChange}
                  selectedLeads={selectedLeads}
                  selectAll={selectAll}
                  handleSelectAll={(checked) =>
                    setSelectedLeads(
                      checked ? leads.map((l) => parseInt(l.id)) : [],
                    )
                  }
                  handleToggleLeadSelection={handleToggleLeadSelection}
                  hasLeads={true}
                />
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default LeadList;
