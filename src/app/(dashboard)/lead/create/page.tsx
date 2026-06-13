import CreateLeadLayout from "@/components/lead/layout/createLeadLayout";
import ProtectedRoute from "@/packages/auth2/client/authorization/protectedRoute";
import ACCESS from "@/global/roles";

export default function CreateLead() {
  return (
    <>
      <ProtectedRoute requiredRole={ACCESS.PUBLIC}>
        <CreateLeadLayout />
      </ProtectedRoute>
    </>
  );
}
