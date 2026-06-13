import React from "react";
import { Search, Plus } from "lucide-react"; // Added Plus icon
import CreateUserFormModal from "../createUser/createUserModal";

interface TopBarProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  activeTab: "active" | "inactive";
  setActiveTab: (tab: "active" | "inactive") => void;
}

const UserListTopBar = ({
  searchQuery,
  setSearchQuery,
  activeTab,
  setActiveTab,
}: TopBarProps) => {
  return (
    <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
      {/* Left side: Search */}
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
        />
      </div>

      {/* Right side: Filters and Actions */}
      <div className="flex items-center gap-4">
        <div className="flex p-1 bg-slate-100 rounded-lg">
          {(["active", "inactive"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 text-xs font-medium rounded-md capitalize transition-all ${
                activeTab === tab
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* The Shadcn Modal Component */}
        <CreateUserFormModal />
      </div>
    </div>
  );
};

export default UserListTopBar;
