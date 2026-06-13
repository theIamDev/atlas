"use client";

import { useEffect, useState } from "react";
import { useLeadProfile } from "@/components/lead/features/leadPage/context/leadProfileContext";
import { UserCog, Users, Search, Check, Loader2, UserPlus } from "lucide-react";
import { useApiContext } from "@/packages/apiServices/apiContext";
import { apiPaths } from "@/components/lead/urls";
import { Spinner } from "@/components/ui/icons";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface UserItem {
  user_id: number;
  full_name: string;
}

const AssignedToComp = () => {
  const { leadProfile, setLeadProfile } = useLeadProfile();
  const { callApi } = useApiContext();

  const [allUsers, setAllUsers] = useState<UserItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState<UserItem | null>(null);

  // Logic to handle Unassigned state in the UI
  const isAssigned = !!leadProfile?.assigned_to?.name;
  const currentName = isAssigned
    ? leadProfile.assigned_to.name
    : "No one assigned";
  const currentId = leadProfile?.assigned_to?.id;
  const leadId = leadProfile?.id;

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const result = await callApi({
          method: "GET",
          server: "BACKEND",
          endpoint: apiPaths.LEAD_USER,
        });
        if (result?.data) {
          setAllUsers(result.data);
        }
      } catch (error) {
        console.error("Failed to fetch users", error);
        toast.error("Could not load team members");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [callApi]);

  const handleFinalSubmit = async () => {
    if (!leadId || !selectedUser) return;
    setSubmitting(true);
    try {
      const result = await callApi({
        method: "PUT",
        server: "BACKEND",
        endpoint: apiPaths.LEAD_ACTION,
        body: {
          id: leadId,
          assigned_to: selectedUser.user_id,
          description: "Lead has been reassigned",
        },
      });
      if (result?.success) {
        setLeadProfile((prev: any) => ({
          ...prev,
          assigned_to: {
            id: selectedUser.user_id,
            name: selectedUser.full_name,
          },
        }));
        toast.success(`Successfully assigned to ${selectedUser.full_name}`);
        setSelectedUser(null); // Reset selection after success
      } else {
        toast.error(result?.body?.message || "Failed to update assignment");
      }
    } catch (error) {
      console.error("Error updating assignee:", error);
      toast.error("An error occurred");
    } finally {
      setSubmitting(false);
    }
  };

  const filteredUsers = allUsers.filter((u) =>
    u.full_name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="py-2 flex flex-col h-full">
      <div className="space-y-6 flex-1">
        {/* Current Owner Badge - Updated for Unassigned state */}
        <div
          className={`p-4 border rounded-2xl flex items-center gap-4 ${isAssigned ? "border-blue-100 bg-blue-50/50" : "border-slate-200 bg-slate-50"}`}
        >
          <div
            className={`size-10 rounded-full flex items-center justify-center text-white shadow-md ring-4 ring-white shrink-0 ${isAssigned ? "bg-blue-600" : "bg-slate-300"}`}
          >
            {isAssigned ? (
              <span className="font-bold text-sm uppercase">
                {currentName.charAt(0)}
              </span>
            ) : (
              <Users size={20} />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p
              className={`text-[10px] font-black uppercase tracking-wider mb-0.5 ${isAssigned ? "text-blue-500" : "text-slate-400"}`}
            >
              Current Owner
            </p>
            <p
              className={`text-sm font-bold truncate ${isAssigned ? "text-slate-800" : "text-slate-500 italic"}`}
            >
              {currentName}
            </p>
          </div>
          <UserCog
            size={16}
            className={isAssigned ? "text-blue-400" : "text-slate-300"}
          />
        </div>

        <div className="pt-2">
          <div className="flex items-center gap-2 mb-4 px-1">
            <Users size={14} className="text-slate-400" />
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Available Team
            </h4>
          </div>

          <div className="relative mb-4">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={14}
            />
            <input
              type="text"
              placeholder="Search team members..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>

          <div className="max-h-[250px] overflow-y-auto pr-2 space-y-1 custom-scrollbar">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-10">
                <Spinner className="w-6 h-6 text-blue-600 animate-spin mb-2" />
                <p className="text-[10px] font-bold text-slate-400 uppercase">
                  Fetching Team...
                </p>
              </div>
            ) : filteredUsers.length > 0 ? (
              filteredUsers.map((user) => {
                // It is "Active" if it's the current owner OR if it's the one the user just clicked
                const isCurrentOwner = user.user_id === Number(currentId);
                const isPendingSelection =
                  selectedUser?.user_id === user.user_id;

                return (
                  <button
                    key={user.user_id}
                    onClick={() => !isCurrentOwner && setSelectedUser(user)}
                    disabled={isCurrentOwner || submitting}
                    className={`w-full flex items-center gap-3 p-2.5 rounded-xl transition-all text-left group ${
                      isPendingSelection
                        ? "bg-blue-600 text-white shadow-md ring-2 ring-blue-100"
                        : isCurrentOwner
                          ? "bg-slate-50 opacity-60 cursor-not-allowed"
                          : "hover:bg-slate-50 active:scale-[0.98]"
                    }`}
                  >
                    <div
                      className={`size-8 rounded-full flex items-center justify-center font-bold text-xs uppercase shrink-0 transition-colors ${
                        isPendingSelection
                          ? "bg-blue-500 text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {user.full_name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm font-semibold truncate ${
                          isPendingSelection ? "text-white" : "text-slate-700"
                        }`}
                      >
                        {user.full_name}
                      </p>
                    </div>
                    {(isCurrentOwner || isPendingSelection) && (
                      <div
                        className={`p-1 rounded-full ${
                          isPendingSelection ? "bg-white/20" : "bg-blue-100"
                        }`}
                      >
                        <Check
                          size={12}
                          className={
                            isPendingSelection ? "text-white" : "text-blue-600"
                          }
                        />
                      </div>
                    )}
                  </button>
                );
              })
            ) : (
              <div className="text-center py-10 text-xs text-slate-400">
                No members found
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Submit Button Section */}
      <div className="mt-8 pt-4 border-t border-slate-100">
        <Button
          onClick={handleFinalSubmit}
          disabled={!selectedUser || submitting}
          className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-200 transition-all active:scale-[0.98] disabled:bg-slate-100 disabled:text-slate-400 disabled:shadow-none gap-2"
        >
          {submitting ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <>
              <UserPlus size={18} />
              Confirm Assignment
            </>
          )}
        </Button>
      </div>
    </div>
  );
};

export default AssignedToComp;
