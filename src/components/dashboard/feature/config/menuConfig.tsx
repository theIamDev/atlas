// menus/menuConfig.ts

import {
  ChartNoAxesCombined,
  Group,
  Settings,
  PersonIcon,
  CheckListIcon,
  Work,
  CreateIcon,
  ImportIcon,
} from "@/components/ui/icons";
import Home from "@/components/ui/icons/home";
import ACCESS from "@/global/roles";
import { MenuConfig } from "./menuType";

const Menu: MenuConfig = {
  main: [
    {
      title: "Home",
      icon: <Home size={20} />,
      route: "/home",
      access: ACCESS.PUBLIC,
    },
    {
      title: "Analytics",
      icon: <ChartNoAxesCombined size={20} />,
      route: "/analytics",
      access: ACCESS.ANALYTICS, //ACCESS.ANALYTICS,
    },
    {
      title: "Leads",
      icon: <PersonIcon size={20} />,
      route: "/lead",
      access: ACCESS.PUBLIC,
    },
    {
      title: "Create Lead",
      icon: <CreateIcon size={20} />,
      route: "/lead/create",
      access: ACCESS.PUBLIC,
    },
    {
      title: "Import Lead",
      icon: <ImportIcon size={20} />,
      route: "/lead/bulk",
      access: ACCESS.IMPORT_LEAD,
    },
    {
      title: "Task",
      icon: <CheckListIcon size={20} />,
      route: "/task",
      access: [],
    },
    {
      title: "Users",
      icon: <Work size={20} />,
      route: "/users",
      access: ACCESS.ACCOUNT,
    },
    {
      title: "Teams",
      icon: <Group size={20} />,
      route: "/teams",
      access: [],
    },
  ],
  settings: [
    {
      title: "Settings",
      icon: <Settings size={20} />,
      access: ACCESS.PUBLIC,
      subItems: [
        { title: "Profile", route: "/profile", access: [] },
        { title: "Users", route: "/users", access: ACCESS.ACCOUNT },
        { title: "Logout", route: "/auth/logout", access: ACCESS.PUBLIC },
      ],
    },
  ],
};

export default Menu;
