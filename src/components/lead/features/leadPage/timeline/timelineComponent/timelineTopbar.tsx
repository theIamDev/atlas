"use client";

import React, { useState, useRef } from "react";
import { Plus, PhoneOutgoing, CalendarDays } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
import DialogItem from "../../../../ui/dropDownModal";
import LeadCallbackForm from "../leadCallbackForm";
import LeadMeetingForm from "../leadMeetingForm";
import { useLeadProfile } from "@/components/lead/features/leadPage/context/leadProfileContext";

const TimelineTopbar = () => {
  const { leadProfile } = useLeadProfile();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [hasOpenDialog, setHasOpenDialog] = useState(false);

  const dropdownTriggerRef = useRef<HTMLButtonElement | null>(null);
  const focusRef = useRef<HTMLButtonElement | null>(null);
  const id = leadProfile.id?.toString() || "";

  function handleDialogItemSelect() {
    focusRef.current = dropdownTriggerRef.current;
  }

  function handleDialogItemOpenChange(open: boolean) {
    setHasOpenDialog(open);
    if (!open && focusRef.current) {
      focusRef.current.focus();
      focusRef.current = null;
    }
  }

  return (
    <div className="flex items-center justify-between w-full px-1 py-1 border-b border-slate-100">
      {/* 1. Left Side: Label */}
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
        Activity History
      </p>

      {/* 2. Right Side: Dropdown Action */}
      <DropdownMenu open={dropdownOpen} onOpenChange={setDropdownOpen}>
        <DropdownMenuTrigger asChild>
          <button
            ref={dropdownTriggerRef}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl transition-all shadow-sm active:scale-95"
          >
            <Plus className="w-3.5 h-3.5 text-white" />
            <span className="text-[11px] font-bold text-white uppercase tracking-wider">
              Add
            </span>
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          className="min-w-48 p-2 rounded-2xl shadow-xl border-slate-100"
          sideOffset={8}
          align="end"
          hidden={hasOpenDialog}
        >
          <DropdownMenuLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2 py-2">
            Select Action
          </DropdownMenuLabel>
          <DropdownMenuSeparator className="bg-slate-100" />
          <DropdownMenuGroup className="space-y-1">
            <DialogItem
              triggerChildren={
                <div className="flex items-center gap-3 w-full px-2 py-2 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
                  <PhoneOutgoing className="w-4 h-4 text-blue-500" />
                  <span className="text-sm font-semibold text-slate-700">
                    Callback
                  </span>
                </div>
              }
              onSelect={handleDialogItemSelect}
              onOpenChange={handleDialogItemOpenChange}
            >
              <DialogTitle className="text-lg font-black text-slate-900">
                Schedule Callback
              </DialogTitle>
              <DialogDescription />
              <LeadCallbackForm id={id} setOpen={handleDialogItemOpenChange} />
            </DialogItem>

            <DialogItem
              triggerChildren={
                <div className="flex items-center gap-3 w-full px-2 py-2 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
                  <CalendarDays className="w-4 h-4 text-blue-500" />
                  <span className="text-sm font-semibold text-slate-700">
                    Meeting
                  </span>
                </div>
              }
              onSelect={handleDialogItemSelect}
              onOpenChange={handleDialogItemOpenChange}
            >
              <DialogTitle className="text-lg font-black text-slate-900">
                Book Meeting
              </DialogTitle>
              <DialogDescription />
              <LeadMeetingForm id={id} setOpen={handleDialogItemOpenChange} />
            </DialogItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default TimelineTopbar;
