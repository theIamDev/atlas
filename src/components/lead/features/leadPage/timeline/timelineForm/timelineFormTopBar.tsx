"use client";

import dynamic from "next/dynamic";
import { useLeadProfile } from "@/components/lead/features/leadPage/context/leadProfileContext";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/icons";
import { UserPlus } from "lucide-react"; // Added for unassigned icon

const AssignedToComp = dynamic(() => import("./assignedToComp"), {
  loading: () => (
    <div className="flex flex-col items-center justify-center py-12 gap-3">
      <Spinner className="w-6 h-6 text-blue-600 animate-spin" />
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
        Loading Team...
      </p>
    </div>
  ),
  ssr: false,
});

const TimelineFormTopBar = () => {
  const { leadProfile } = useLeadProfile();

  // Logic to handle missing assignee
  const isAssigned = !!leadProfile?.assigned_to?.name;
  const displayName = isAssigned ? leadProfile.assigned_to.name : "Unassigned";
  const displayInitial = isAssigned
    ? leadProfile.assigned_to.name.charAt(0)
    : null;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-col">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">
            Update Feed
          </p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <button className="flex items-center gap-2 bg-slate-50 border border-slate-100 p-1 pr-3 rounded-full shadow-sm transition-all hover:bg-slate-100 hover:border-slate-300 active:scale-95 outline-none group">
              <div
                className={`size-5 rounded-full flex items-center justify-center shrink-0 shadow-sm transition-colors ${isAssigned ? "bg-blue-600 group-hover:bg-blue-700" : "bg-slate-400 group-hover:bg-slate-500"}`}
              >
                {isAssigned ? (
                  <span className="text-[9px] font-bold text-white uppercase">
                    {displayInitial}
                  </span>
                ) : (
                  <UserPlus size={10} className="text-white" />
                )}
              </div>
              <span
                className={`text-[11px] font-bold truncate max-w-[120px] ${isAssigned ? "text-slate-700" : "text-slate-400 italic"}`}
              >
                {displayName}
              </span>
            </button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-[425px] rounded-[1.5rem] border-none shadow-2xl p-0 overflow-hidden">
            <DialogHeader className="px-6 pt-6 pb-2">
              <DialogTitle className="text-lg font-bold text-slate-800">
                {isAssigned ? "Change Assignee" : "Assign Lead"}
              </DialogTitle>
            </DialogHeader>

            <div className="px-6 pb-6">
              <AssignedToComp />
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default TimelineFormTopBar;
