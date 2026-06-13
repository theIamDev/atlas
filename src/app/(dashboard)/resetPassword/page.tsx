import ForgotPasswordLayout from "@/components/authentication/layouts/forgotPassword";
import ProtectedRoute from "@/packages/auth2/client/authorization/protectedRoute";
import ACCESS from "@/global/roles";
export default async function ResetPassword() {
  return (
    <ProtectedRoute requiredRole={ACCESS.PUBLIC}>
      <div className="flex items-center justify-center flex-col h-full">
        <ForgotPasswordLayout name="" />
      </div>
    </ProtectedRoute>
  );
}
