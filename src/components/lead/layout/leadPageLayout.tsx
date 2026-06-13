"use client";

import Link from "next/link";
import { AlertCircle, MoveLeft } from "lucide-react";
import {
  LeadProfileProvider,
  useLeadProfile,
} from "@/components/lead/features/leadPage/context/leadProfileContext";
import LeadPageMain from "../features/leadPage/leadPageMain";

const LeadPageContent = () => {
  const { leadNotFound } = useLeadProfile();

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

  return <LeadPageMain />;
};

const LeadPageLayout = ({ leadId }: { leadId: string }) => {
  return (
    <LeadProfileProvider leadId={leadId}>
      <LeadPageContent />
    </LeadProfileProvider>
  );
};

export default LeadPageLayout;
