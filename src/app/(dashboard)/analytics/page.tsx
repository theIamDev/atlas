import AnalyticsLayout from "@/components/analytics/layout/analyticsLayout";
import ProtectedRoute from "@/packages/auth2/client/authorization/protectedRoute";
import ACCESS from "@/global/roles";

export default function Analytics() {
  return (
    <ProtectedRoute requiredRole={ACCESS.ANALYTICS}>
      <AnalyticsLayout />
    </ProtectedRoute>
  );
}
