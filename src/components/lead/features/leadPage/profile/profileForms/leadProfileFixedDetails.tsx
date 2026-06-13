"use client";

import React from "react";
import { UserIcon, UserMinus } from "lucide-react"; // Added UserMinus for unassigned visual
import { useLeadProfile } from "@/components/lead/features/leadPage/context/leadProfileContext";
import { Badge } from "@/components/ui/badge";
import Box from "@/components/ui/icons/box";
import FireColored from "@/components/ui/icons/fireColored";
import IceColored from "@/components/ui/icons/iceColored";
import { formatDate } from "@/packages/formatDate";

/**
 * Helper component for consistent row styling.
 */
const DetailRow = ({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`mb-3 flex flex-col gap-1 ${className}`}>
    <span className="text-sm font-semibold text-gray-500">{label}</span>
    {children}
  </div>
);

const LeadProfileFixedDetails = () => {
  const { leadProfile } = useLeadProfile();

  if (!leadProfile) return null;

  // Safe checks for unassigned/missing data
  const statusName = leadProfile?.lead_status?.name ?? "No Status";
  const assignedName = leadProfile?.assigned_to?.name ?? "Unassigned";
  const isAssigned = !!leadProfile?.assigned_to?.name;

  return (
    <div className="space-y-4">
      {/* Status Section */}
      <DetailRow label="Status">
        <Badge
          className={`w-full justify-center py-2 text-sm font-medium rounded-sm border-none ${
            leadProfile?.lead_status?.name
              ? "bg-indigo-400 hover:bg-indigo-500/75 text-white"
              : "bg-slate-200 text-slate-500"
          }`}
        >
          {statusName}
        </Badge>
      </DetailRow>

      {/* Source Section */}
      <DetailRow label="Source">
        <Badge
          variant="outline"
          className="w-full justify-center py-2 gap-2 text-sm font-medium text-gray-700 rounded-sm"
        >
          <Box size={18} />
          {leadProfile?.source ?? "Unknown Source"}
        </Badge>
      </DetailRow>

      {/* Priority Section */}
      <div className="flex items-center justify-between py-1">
        <span className="text-sm font-semibold text-gray-500">Priority</span>
        <Badge
          variant="outline"
          className="inline-flex gap-1.5 items-center px-3 py-1 text-sm font-medium text-gray-700"
        >
          {leadProfile?.priority === "hot" ? (
            <FireColored size={14} />
          ) : (
            <IceColored size={14} />
          )}
          <span className="capitalize">
            {leadProfile?.priority ?? "Normal"}
          </span>
        </Badge>
      </div>

      {/* Assignment Section - REWRITE TO MATCH UNASSIGNED SCENARIO */}
      <div className="flex items-center justify-between py-1">
        <span className="text-sm font-semibold text-gray-500">Assigned to</span>
        <div
          className={`flex items-center gap-1.5 ${isAssigned ? "text-gray-700" : "text-slate-400 italic"}`}
        >
          {isAssigned ? (
            <UserIcon size={14} className="text-gray-400" />
          ) : (
            <UserMinus size={14} className="text-slate-300" />
          )}
          <span className="text-sm font-medium">{assignedName}</span>
        </div>
      </div>

      {/* Dates Section */}
      <div className="pt-2 border-t border-gray-100 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-gray-500">Created</span>
          <span className="text-gray-700 font-medium">
            {leadProfile?.created_dt
              ? formatDate(leadProfile.created_dt)
              : "N/A"}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-gray-500">Last updated</span>
          <span className="text-gray-700 font-medium">
            {leadProfile?.last_updated_dt
              ? formatDate(leadProfile.last_updated_dt)
              : "N/A"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default LeadProfileFixedDetails;
