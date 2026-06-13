"use client";

import React from "react";
import Link from "next/link";
import { MessageSquare } from "lucide-react"; // Using Lucide version to avoid conflict
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import Avataar from "../leadPage/avataar";

// Importing only custom icons from your library
import {
  Phone,
  WhatsAppOutline,
  Bookmark,
  CalendarIcon,
} from "@/components/ui/icons";

import { paths } from "../../urls";
import { Lead } from "@/components/lead/features/leadObject";
import { formatDate } from "@/packages/formatDate";
import { useLeadSave } from "../../hooks/useLeadSave";
import { cn } from "@/packages/tailwindClassnameMergeLib";

type LeadCardProps = {
  isSelected: boolean;
  onToggle: () => void;
  idx: number;
  lead: Lead;
};

export const LeadCard: React.FC<LeadCardProps> = ({
  lead,
  isSelected,
  onToggle,
}) => {
  const { isSaved, toggleSave } = useLeadSave(lead.id);

  const priorityStyles = {
    hot: "bg-red-50 text-red-700 border-red-100",
    warm: "bg-orange-50 text-orange-700 border-orange-100",
    cold: "bg-slate-50 text-slate-700 border-slate-100",
  };

  return (
    <Card
      className={cn(
        "relative flex flex-col overflow-hidden transition-all duration-200 border bg-white",
        isSelected
          ? "border-blue-500 ring-1 ring-blue-500 shadow-md"
          : "border-slate-200 shadow-sm hover:border-slate-300",
      )}
    >
      {/* Top Bar: Source & Selection */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-50/50 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="bg-white p-1 rounded border border-slate-200 flex items-center justify-center">
            <MessageSquare size={12} className="text-slate-500" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
            {lead.source ?? "Direct"}
          </span>
        </div>
        <Checkbox
          checked={isSelected}
          onCheckedChange={onToggle}
          className="rounded-full border-slate-300 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
        />
      </div>

      <CardContent className="p-4 flex-1">
        <div className="flex items-start justify-between mb-4">
          <Link
            href={paths.leadPage + lead.id}
            className="flex items-center gap-3 group outline-none"
          >
            {/* Letter Avatar - Squircle (rounded-xl) style */}
            <div className="h-10 w-10 shrink-0 flex items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm text-sm font-bold text-slate-700 transition-all group-hover:border-blue-200 group-hover:bg-blue-50 group-hover:text-blue-600 group-active:scale-95">
              {(lead.name || "A").trim().charAt(0).toUpperCase()}
            </div>

            <div className="flex flex-col min-w-0">
              <span className="text-sm font-bold text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                {lead.name ?? "Anonymous Lead"}
              </span>
              <span className="text-[11px] font-medium text-slate-500 truncate">
                {lead.lead_status?.name || "New Lead"}
              </span>
            </div>
          </Link>

          <Badge
            variant="outline"
            className={cn(
              "text-[10px] font-bold uppercase px-2 py-0.5 border",
              priorityStyles[lead.priority as keyof typeof priorityStyles] ||
                priorityStyles.cold,
            )}
          >
            {lead.priority || "Normal"}
          </Badge>
        </div>

        {/* Quick Action Buttons - GRID for better thumb-reach */}
        <div className="grid grid-cols-2 gap-2 mt-2">
          <Button
            asChild
            variant="outline"
            className="h-10 gap-2 border-slate-200 text-slate-700 font-bold text-xs hover:bg-green-50 hover:text-green-700 hover:border-green-200 transition-all active:scale-95"
          >
            <Link href={`https://wa.me/${lead.contact}`} target="_blank">
              <div className="text-green-600">
                <WhatsAppOutline size={14} />
              </div>
              WhatsApp
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-10 gap-2 border-slate-200 text-slate-700 font-bold text-xs hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-all active:scale-95"
          >
            <Link href={`tel:${lead.contact}`}>
              <div className="text-blue-600">
                <Phone size={14} />
              </div>
              Call Now
            </Link>
          </Button>
        </div>
      </CardContent>

      <CardFooter className="px-4 py-3 bg-slate-50/30 flex items-center justify-between border-t border-slate-100">
        <div className="flex items-center gap-1.5 text-slate-400">
          <CalendarIcon size={12} />
          <span className="text-[10px] font-bold tracking-tight">
            {formatDate(lead.created_dt)}
          </span>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "h-8 w-8 rounded-lg transition-colors",
            isSaved
              ? "bg-yellow-50 text-yellow-600"
              : "text-slate-400 hover:bg-slate-100",
          )}
          onClick={(e) => {
            e.preventDefault();
            toggleSave();
          }}
        >
          <div className={cn(isSaved ? "text-yellow-600" : "text-slate-400")}>
            <Bookmark
              size={16}
              className={isSaved ? "fill-yellow-600" : "fill-none"}
            />
          </div>
        </Button>
      </CardFooter>
    </Card>
  );
};
