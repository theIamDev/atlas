import Calendar from "@/components/tasks/feature/calendar";
import ProtectedRoute from "@/packages/auth2/client/authorization/protectedRoute";
import ACCESS from "@/global/roles";
export default function Tasks() {
  return (
    <ProtectedRoute requiredRole={ACCESS.PUBLIC}>
      <Calendar />
    </ProtectedRoute>
  );
}
