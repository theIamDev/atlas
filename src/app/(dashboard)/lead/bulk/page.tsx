import React from "react";
import BulkImport from "@/components/lead/layout/bulkImport";
import ProtectedRoute from "@/packages/auth2/client/authorization/protectedRoute";
import ACCESS from "@/global/roles";

const LeadImport = () => {
  return (
    <ProtectedRoute requiredRole={ACCESS.IMPORT_LEAD}>
      <BulkImport />
    </ProtectedRoute>
  );
};

export default LeadImport;
