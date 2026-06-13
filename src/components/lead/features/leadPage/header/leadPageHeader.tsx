"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { Bookmark, Share2, ArrowLeft, Headphones } from "lucide-react";
import { useLeadProfile } from "@/components/lead/features/leadPage/context/leadProfileContext";
import { useLeadSave } from "../../../hooks/useLeadSave";
import { cn } from "@/packages/tailwindClassnameMergeLib";

const ShareModal = dynamic(
  () => import("@/components/propertyPage/features/shareModal")
);

const LeadPageHeader = ({ id, navItems, activeTab, setActiveTab }: any) => {
  const router = useRouter();
  const { leadProfile } = useLeadProfile();
  const { isSaved, toggleSave } = useLeadSave(id);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const contactNumber = leadProfile?.contact ?? "";

  return (
    <section className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-xl border-b border-slate-200/60 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-4">
            <Button
              variant="secondary"
              size="icon"
              onClick={() => router.back()}
              className="rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-500 hover:text-blue-600 shadow-none transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex flex-col">
              <h1 className="text-lg md:text-xl font-black text-slate-900 tracking-tight leading-none truncate max-w-[140px] md:max-w-sm">
                {leadProfile?.name ?? "Lead Details"}
              </h1>
              <p className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mt-1">
                Ref: <span className="text-blue-600">#{id}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsShareModalOpen(true)}
              className="rounded-xl text-slate-400 hover:text-blue-600 hover:bg-blue-50 hidden sm:flex"
            >
              <Share2 className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSave}
              className={cn(
                "rounded-xl h-10 w-10 transition-all shadow-none",
                isSaved
                  ? "bg-amber-50 text-amber-500"
                  : "bg-slate-100 text-slate-400 hover:bg-blue-50 hover:text-blue-600"
              )}
            >
              <Bookmark className={cn("w-5 h-5", isSaved && "fill-current")} />
            </Button>
            <a href={contactNumber ? `tel:${contactNumber}` : "#"}>
              <Button
                disabled={!contactNumber}
                className="rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-5 h-10 shadow-lg shadow-blue-100 active:scale-95 transition-all flex items-center gap-2"
              >
                <Headphones className="w-4 h-4" />
                <span className="hidden md:inline">Connect</span>
              </Button>
            </a>
          </div>
        </div>

        <div className="flex items-center justify-start overflow-x-auto no-scrollbar pb-2 pt-1">
          <nav className="flex items-center gap-2 bg-slate-100/50 p-1 rounded-2xl">
            {navItems.map((item: any, index: number) => (
              <button
                key={item.name}
                onClick={() => setActiveTab(index)}
                className={cn(
                  "relative whitespace-nowrap px-6 py-2 text-xs md:text-sm font-bold transition-all rounded-xl",
                  activeTab === index
                    ? "bg-white text-blue-600 shadow-sm ring-1 ring-blue-100"
                    : "text-slate-500 hover:text-slate-800"
                )}
              >
                {item.name}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
};

export default LeadPageHeader;
