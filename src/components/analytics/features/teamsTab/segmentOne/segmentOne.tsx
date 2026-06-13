import React, { useState, useMemo, useEffect } from "react";
import {
  ArrowLeft,
  Search,
  ChevronRight,
  Zap,
  Loader2,
  RotateCw,
} from "lucide-react";
import Activity from "./activity";
import { useApiContext } from "@/packages/apiServices/apiContext";
import { apiPaths } from "@/components/analytics/urls";
import { useSearchParams } from "next/navigation";

interface Agent {
  id: number;
  name: string;
  touches: number;
}

const SegmentOne: React.FC = () => {
  const { callApi } = useApiContext();
  const [loading, setLoading] = useState(true);
  const [teamData, setTeamData] = useState<Agent[]>([]);
  const [viewMode, setViewMode] = useState<"top" | "bottom">("top");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const searchParams = useSearchParams();

  const fetchPerformance = async () => {
    setLoading(true);
    try {
      const endpoint = `${apiPaths.TEAM_PERFORMANCE}?${searchParams.toString()}`;
      const response = await callApi({
        method: "GET",
        server: "BACKEND",
        endpoint: endpoint,
      });

      const formattedData = response?.data.map((item: any) => ({
        id: item.id,
        name: item.name || `Agent ${item.id}`,
        touches: item.touches,
      }));

      setTeamData(formattedData || []);
    } catch (error) {
      console.error("Failed to fetch team performance:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPerformance();
  }, [searchParams]);

  const processedData = useMemo(() => {
    return [...teamData]
      .filter((a) => a.name.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) =>
        viewMode === "top" ? b.touches - a.touches : a.touches - b.touches,
      );
  }, [searchTerm, viewMode, teamData]);

  const maxTouches = useMemo(
    () => Math.max(...teamData.map((a) => a.touches), 1),
    [teamData],
  );

  if (selectedAgent) {
    return (
      <div className="w-full bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden animate-in fade-in slide-in-from-right-4 duration-300">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <button
            onClick={() => setSelectedAgent(null)}
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-all active:scale-95"
          >
            <ArrowLeft size={16} /> Back to Team
          </button>
          <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
        </div>

        <div className="p-8">
          <div className="flex flex-col gap-1 mb-8">
            <h2 className="text-4xl font-black text-slate-900 tracking-tighter">
              {selectedAgent.name}
            </h2>
            <div className="flex items-center gap-2 text-blue-600 font-bold">
              <Zap size={18} fill="currentColor" />
              <span>{selectedAgent.touches} Unique Leads Touched</span>
            </div>
          </div>
          <Activity agentName={selectedAgent.name} agentId={selectedAgent.id} />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden font-sans">
      <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/50">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">
            Team Performance
          </h2>
          <button
            onClick={fetchPerformance}
            disabled={loading}
            className="p-1.5 rounded-lg hover:bg-slate-200/50 text-slate-400 hover:text-blue-600 transition-colors disabled:opacity-50"
          >
            <RotateCw size={16} className={loading ? "animate-spin" : ""} />
          </button>
        </div>

        <div className="flex bg-white border border-slate-200 p-1 rounded-xl shadow-inner">
          <button
            onClick={() => setViewMode("top")}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${viewMode === "top" ? "bg-slate-900 text-white shadow-md" : "text-slate-500"}`}
          >
            Top Touches
          </button>
          <button
            onClick={() => setViewMode("bottom")}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${viewMode === "bottom" ? "bg-rose-500 text-white shadow-md" : "text-slate-500"}`}
          >
            Bottom
          </button>
        </div>
      </div>

      <div className="px-6 py-3 border-b border-slate-100 flex items-center gap-3 bg-white">
        <Search size={16} className="text-slate-400" />
        <input
          type="text"
          placeholder="Search team member..."
          className="text-sm outline-none w-full"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="max-h-[500px] overflow-y-auto divide-y divide-slate-50 min-h-[300px] relative">
        {loading && teamData.length === 0 ? (
          <div className="absolute inset-0 flex items-center justify-center bg-white/50 z-10">
            <Loader2 className="animate-spin text-blue-500" size={32} />
          </div>
        ) : processedData.length > 0 ? (
          processedData.map((agent, index) => {
            const score = (agent.touches / maxTouches) * 100;
            return (
              <div
                key={agent.id}
                onClick={() => setSelectedAgent(agent)}
                className="p-5 hover:bg-slate-50/80 transition-all cursor-pointer group flex flex-col gap-3"
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-black text-slate-300 w-4">
                      {index + 1 < 10 ? `0${index + 1}` : index + 1}
                    </span>
                    <p className="text-sm font-bold text-slate-700 group-hover:text-blue-600 transition-colors">
                      {agent.name}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-black text-slate-900">
                      {agent.touches}
                    </span>
                    <ChevronRight
                      size={14}
                      className="text-slate-300 group-hover:translate-x-1 transition-transform"
                    />
                  </div>
                </div>
                <div className="relative h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-1000 rounded-full ${viewMode === "top" ? "bg-blue-500" : "bg-rose-400"}`}
                    style={{ width: `${score}%` }}
                  />
                </div>
              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center p-20 text-center">
            <div className="p-4 bg-slate-50 rounded-full mb-4">
              <Search size={24} className="text-slate-300" />
            </div>
            <p className="text-slate-500 font-medium text-sm">
              No activity logs found.
            </p>
            <p className="text-slate-400 text-xs mt-1">
              Try adjusting your search or filters.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SegmentOne;
