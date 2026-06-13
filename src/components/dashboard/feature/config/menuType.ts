import { ReactNode } from "react";

export interface MenuItem {
  title: string;
  icon?: ReactNode;
  route?: string;
  subItems?: MenuItem[];
  access: string[];
}

export interface MenuConfig {
  main: MenuItem[];
  settings: MenuItem[];
}
