"use client";

import { lazy, Suspense, useState } from "react";
import LeadPageHeader from "@/components/lead/features/leadPage/header/leadPageHeader";
import { useLeadProfile } from "./context/leadProfileContext";
import Link from "next/link";
import { Spinner } from "@/components/ui/icons";
import { MoveLeft, AlertCircle } from "lucide-react";

const LeadProfile = lazy(
  () => import("@/components/lead/features/leadPage/profile/leadProfile"),
);
const LeadTimeLine = lazy(
  () => import("@/components/lead/features/leadPage/timeline/leadTimeline"),
);

const LeadPageMain = () => {
  const { leadId, leadNotFound } = useLeadProfile();
  const [activeTab, setActiveTab] = useState(0);

  // 1. Modern "Not Found" State
  if (leadNotFound) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[90vh] px-6 text-center">
        <div className="w-20 h-20 bg-slate-100 rounded-[2.5rem] flex items-center justify-center mb-6">
          <AlertCircle className="w-10 h-10 text-slate-400" />
        </div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
          Lead Missing
        </h1>
        <p className="mt-3 text-slate-500 max-w-xs leading-relaxed">
          The lead data you&apos;re requesting is no longer in the vault or the
          link has expired.
        </p>
        <Link href="/lead" className="mt-8">
          <button className="flex items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-xl shadow-slate-200 hover:scale-105 active:scale-95 transition-all">
            <MoveLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
        </Link>
      </div>
    );
  }

  // 2. Navigation Items Definition
  const navItems = [
    { name: "Timeline", component: <LeadTimeLine /> },
    { name: "Profile Info", component: <LeadProfile /> },
  ];

  return (
    <main className="flex flex-col min-h-screen bg-slate-50/30">
      {/* 3. Global Adaptive Header */}
      <LeadPageHeader
        id={leadId ? parseInt(leadId) : 0}
        navItems={navItems}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* 4. Content Area with Smooth Transition */}
      <section className="flex-1 w-full max-w-7xl mx-auto md:p-4 lg:p-6">
        <Suspense
          fallback={
            <div className="flex flex-col items-center justify-center min-h-[60vh] animate-in fade-in duration-500">
              <div className="relative">
                <Spinner className="w-10 h-10 text-indigo-600" />
                <div className="absolute inset-0 w-10 h-10 border-4 border-slate-100 rounded-full" />
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-widest text-slate-400">
                Syncing Lead Data...
              </p>
            </div>
          }
        >
          <div className="animate-in slide-in-from-bottom-2 duration-300">
            {navItems[activeTab].component}
          </div>
        </Suspense>
      </section>

      {/* 5. Mobile Quick-Action Spacer */}
      <div className="h-20 md:hidden" />
    </main>
  );
};

export default LeadPageMain;
