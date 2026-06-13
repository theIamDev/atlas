"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import CONFIG from "@/global/config";
import { Spinner } from "@/components/ui/icons";
import { logout_service } from "@/components/authentication/features/authObject";

const Logout = () => {
  const router = useRouter();
  useEffect(() => {
    if (!router) return;
    const handleLogout = async () => {
      await logout_service();
      router.push(CONFIG.AUTH.DEFAULT_LOGOUT_REDIRECT);
    };

    handleLogout();
  }, [router]);
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-200">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg flex flex-col items-center">
        <Spinner className="w-8 h-8 animate-spin text-blue-500" />
        <p className="mt-4 text-lg font-medium">
          Logging you out, please wait...
        </p>
      </div>
    </div>
  );
};

export default Logout;
