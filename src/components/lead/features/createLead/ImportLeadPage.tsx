"use client";
import React from "react";

import LeadImport from "@/components/lead/features/createLead/importLeadResources/leadImport";
import { ImportProvider } from "@/components/lead/features/createLead/importLeadResources/importContext";

const LeadImportPage = () => {
  return (
    <div className="p-4 py-2 w-full max-w-full overflow-x-hidden">
      <ImportProvider>
        <LeadImport />
      </ImportProvider>
    </div>
  );
};

export default LeadImportPage;
