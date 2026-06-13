import UserProfileLayout from "@/components/profile/layout/userProfileLayout";
import ProtectedRoute from "@/packages/auth2/client/authorization/protectedRoute";
import ACCESS from "@/global/roles";

const EmployeeProfile = () => {
  return (
    <ProtectedRoute requiredRole={ACCESS.PUBLIC}>
      <UserProfileLayout />
    </ProtectedRoute>
  );
};

export default EmployeeProfile;
