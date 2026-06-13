import Lead from "@/components/lead/layout/leadLayout";
import ProtectedRoute from "@/packages/auth2/client/authorization/protectedRoute";
import ACCESS from "@/global/roles";

export default function LeadPage() {
  return (
    <ProtectedRoute requiredRole={ACCESS.PUBLIC}>
      <Lead />
    </ProtectedRoute>
  );
}
