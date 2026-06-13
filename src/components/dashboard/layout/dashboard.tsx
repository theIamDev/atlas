"use client";

import DashboardHeader from "@/components/dashboard/feature/dashboardHeader";
import { SidebarProvider } from "@/components/ui/sidebar";
import dynamic from "next/dynamic";

const DashboardSideMenu = dynamic(
  () => import("@/components/dashboard/feature/sideBar")
);

const Dashboard = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen w-full  relative">
      <SidebarProvider>
        <DashboardHeader />
        <DashboardSideMenu />
        <section
          className={`rounded-lg min-h-screen md:mt-12 mt-8 py-4 md:px-2 md:mx-2 flex-0 w-full shadow-sm`}
        >
          {children}
        </section>
      </SidebarProvider>
    </div>
  );
};

export default Dashboard;
