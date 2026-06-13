import { useSession } from "@/packages/auth2/client/authentication/sessionContext";
import Notifs from "../ui/notifs";
import ProfilePopover from "../ui/profilePopover";
import ProfileTab from "../ui/profileTab";
import CustomTrigger from "./customSidebarTrigger";

interface DashboardNavProps {
  onNext?: () => void;
  name?: string;
  img?: string;
  email?: string;
}

export default function DashboardHeader({ onNext }: DashboardNavProps) {
  const { user } = useSession();

  // 1. Unified Initial Logic
  const initial = (user?.first_name || user?.email || "U")
    .charAt(0)
    .toUpperCase();

  // 2. Consistent Avatar Styling
  const avatarStyle =
    "size-8 flex items-center justify-center rounded-full bg-slate-50 font-bold text-sky-700 border border-sky-100 shadow-sm";

  return (
    <nav className="fixed top-0 z-50 flex w-full items-center border-b bg-white/95 backdrop-blur-sm">
      {/* Sidebar Info - Fixed Typography Hierarchy */}
      <div className="hidden h-full min-w-64 flex-col items-center justify-center border-r py-3 md:flex">
        <h4 className="text-sm font-bold text-slate-800 leading-tight">
          {user?.organisation_name || "Organisation"}
        </h4>
        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          {user?.location_name || "Location"}
        </p>
      </div>

      {/* Main Bar Actions */}
      <div className="flex flex-1 items-center justify-between px-4 py-2.5">
        <CustomTrigger />

        <div className="flex items-center gap-4">
          <Notifs />

          <ProfilePopover
            initial={initial}
            email={user?.email}
            username={user?.full_name}
            className="mr-2"
            trigger={
              <ProfileTab
                name={user?.first_name ?? "Loading..."}
                initial={initial}
                avatarClass={avatarStyle}
                className="text-sm"
                profileNameTag="hidden md:flex"
              />
            }
          />
        </div>
      </div>
    </nav>
  );
}
