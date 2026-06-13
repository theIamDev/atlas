import UserListLayout from "@/components/account/layout/userListLayout";
import ProtectedRoute from "@/packages/auth2/client/authorization/protectedRoute";
import ACCESS from "@/global/roles";

export default function Account() {
  return (
    <ProtectedRoute requiredRole={ACCESS.ACCOUNT}>
      <UserListLayout />
    </ProtectedRoute>
  );
}
