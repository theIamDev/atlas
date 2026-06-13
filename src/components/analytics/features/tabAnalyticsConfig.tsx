import dynamic from "next/dynamic";
import { LayoutDashboard, Users, UsersRound } from "lucide-react";
import { Spinner } from "@/components/ui/icons";
import ACCESS from "@/global/roles";

const TabLoader = () => (
  <div className="flex items-center justify-center h-screen">
    <Spinner />
  </div>
);

// 1. Configuration: accessLevel here represents the "Key" required to see the tab
export const TABS_CONFIG = [
  {
    id: "overview",
    name: "Overview",
    icon: <LayoutDashboard size={18} />,
    requiredPermission: ACCESS.PUBLIC,
    component: dynamic(() => import("./overviewTab/overviewTab"), {
      loading: TabLoader,
    }),
  },
  {
    id: "leads",
    name: "Leads",
    icon: <Users size={18} />,
    requiredPermission: [],
    component: dynamic(() => import("./leadsTab/leadsTab"), {
      loading: TabLoader,
    }),
  },
  {
    id: "team",
    name: "Team Insight",
    icon: <UsersRound size={18} />,
    requiredPermission: ACCESS.PUBLIC,
    component: dynamic(() => import("./teamsTab/teamsTab"), {
      loading: TabLoader,
    }),
  },
];
