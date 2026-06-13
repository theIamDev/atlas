import { useState } from "react";
import UserListTopBar from "./userListTopBar_U2";
import UserListTable from "./userListTable_U2";

const UserListContainer = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"active" | "inactive">("active");

  return (
    <div className="w-full max-w-7xl mx-auto p-6 space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          User Management
        </h1>
        <p className="text-sm text-slate-500">
          Manage your team members and their account permissions.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <UserListTopBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
        <UserListTable searchQuery={searchQuery} statusFilter={activeTab} />
      </div>
    </div>
  );
};

export default UserListContainer;
