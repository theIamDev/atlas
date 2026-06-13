import React, { useEffect, useState, useMemo } from "react";
import {
  MoreHorizontal,
  Mail,
  Loader2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useApiContext } from "@/packages/apiServices/apiContext";
import { apiPaths } from "@/components/account/urls";

interface User {
  user_id: number;
  full_name: string;
  email: string;
  user_name: string;
  is_active: boolean;
}

interface UserListTableProps {
  searchQuery: string;
  statusFilter: "active" | "inactive";
}

interface PaginationMeta {
  total_items: number;
  total_pages: number;
  current_page: number;
  per_page: number;
}

const UserListTable = ({ searchQuery, statusFilter }: UserListTableProps) => {
  const { callApi } = useApiContext();
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize page from URL if present, otherwise default to 1
  const [currentPage, setCurrentPage] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return parseInt(params.get("page") || "1", 10);
  });

  const [meta, setMeta] = useState<PaginationMeta>({
    total_items: 0,
    total_pages: 1,
    current_page: 1,
    per_page: 10,
  });

  // Effect to sync URL whenever page or status changes
  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("page", currentPage.toString());
    url.searchParams.set("status", statusFilter);
    window.history.pushState({}, "", url.toString());
  }, [currentPage, statusFilter]);

  // Reset to first page when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter]);

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const activeValue = statusFilter === "active" ? "true" : "false";
      const response = await callApi({
        method: "GET",
        server: "BACKEND",
        endpoint: `${apiPaths.USERAPI}?is_active=${activeValue}&page=${currentPage}`,
      });

      setUsers(response?.data || []);
      if (response?.meta?.pagination) {
        setMeta(response.meta.pagination);
      }
    } catch (error) {
      console.error("API Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [currentPage, statusFilter]);

  const filteredUsers = useMemo(() => {
    const search = (searchQuery ?? "").toLowerCase();
    if (!search) return users;

    return users.filter((u) => {
      const name = (u.full_name ?? "").toLowerCase();
      const email = (u.email ?? "").toLowerCase();
      return name.includes(search) || email.includes(search);
    });
  }, [users, searchQuery]);

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col shadow-sm">
      <div className="overflow-x-auto min-h-[400px] relative">
        {/* Loading Overlay for page transitions */}
        {isLoading && users.length > 0 && (
          <div className="absolute inset-0 bg-white/50 z-10 flex items-center justify-center backdrop-blur-[1px]">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          </div>
        )}

        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                User
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                Username
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                Status
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isLoading && users.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-20 text-center">
                  <div className="flex flex-col items-center gap-2 text-slate-400">
                    <Loader2 className="w-8 h-8 animate-spin" />
                    <p className="text-sm">Fetching users...</p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr
                  key={user.user_id}
                  className="hover:bg-slate-50/80 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 group-hover:bg-blue-100 group-hover:text-blue-600 flex items-center justify-center font-bold text-xs transition-colors">
                        {user.full_name?.charAt(0).toUpperCase() || "U"}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-slate-900">
                          {user.full_name}
                        </span>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <Mail className="w-3 h-3" /> {user.email}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {user.user_name}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                        user.is_active
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                          : "bg-rose-50 text-rose-700 border border-rose-100"
                      }`}
                    >
                      {user.is_active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-all">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {!isLoading && filteredUsers.length === 0 && (
          <div className="p-20 text-center">
            <p className="text-sm text-slate-500">
              No users found matching your search.
            </p>
          </div>
        )}
      </div>

      {/* Pagination Footer */}
      <div className="flex items-center justify-between px-6 py-3 border-t border-slate-100 bg-slate-50/50">
        <div className="text-xs font-medium text-slate-500">
          Showing <span className="text-slate-900">{meta.current_page}</span> /{" "}
          <span className="text-slate-900">{meta.total_pages}</span> pages
          <span className="ml-2 px-2 py-0.5 bg-slate-200/50 rounded-full text-[10px]">
            {meta.total_items} total users
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentPage((prev) => prev - 1)}
            disabled={currentPage <= 1 || isLoading}
            className="p-1.5 rounded-md border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm"
          >
            <ChevronLeft className="w-4 h-4 text-slate-600" />
          </button>

          <button
            onClick={() => setCurrentPage((prev) => prev + 1)}
            disabled={currentPage >= meta.total_pages || isLoading}
            className="p-1.5 rounded-md border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm"
          >
            <ChevronRight className="w-4 h-4 text-slate-600" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserListTable;
