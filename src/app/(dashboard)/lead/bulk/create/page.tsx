import LeadImportLayout from "@/components/lead/layout/createLeadBulkImport";
import ProtectedRoute from "@/packages/auth2/client/authorization/protectedRoute";
import ACCESS from "@/global/roles";

export default function Import() {
  return (
    <ProtectedRoute requiredRole={ACCESS.IMPORT_LEAD}>
      <LeadImportLayout />
    </ProtectedRoute>
  );
}
