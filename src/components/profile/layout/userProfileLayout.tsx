"use client";

import React, { useState } from "react";

const UserProfileLayout = () => {
  // Local state to replace ProfileProvider dependency
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState({
    name: "John Doe",
    role: "Senior Product Designer",
    email: "john.doe@example.com",
    phone: "+1 (555) 000-0000",
    status: "Active",
    department: "Product Team",
    joinedDate: "Jan 12, 2023",
  });

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 space-y-6 scroll-smooth">
      {/* 1. Header Section (Replacement for UserProfileHeader) */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="h-20 w-20 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold">
            {user.name.charAt(0)}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{user.name}</h1>
            <p className="text-slate-500">{user.role}</p>
          </div>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors text-sm font-medium"
        >
          {isEditing ? "Save Profile" : "Edit Profile"}
        </button>
      </div>

      <div className="flex gap-6 items-stretch md:flex-row flex-col">
        {/* 2. Left Column: Personal Info (Replacement for UserProfileEditable) */}
        <div className="md:w-1/3 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
            Contact Information
          </h3>
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-400">Email Address</label>
              <p className="text-slate-900 font-medium">{user.email}</p>
            </div>
            <div>
              <label className="text-xs text-slate-400">Phone Number</label>
              <p className="text-slate-900 font-medium">{user.phone}</p>
            </div>
            <div>
              <label className="text-xs text-slate-400">Location</label>
              <p className="text-slate-900 font-medium">Remote / New York</p>
            </div>
          </div>
        </div>

        {/* 3. Right Column: Work Details (Replacement for UserWorkDetailsEditable) */}
        <div className="md:w-2/3 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
            Work Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-slate-50 rounded-lg">
              <span className="text-xs text-slate-500">Department</span>
              <p className="text-slate-900 font-semibold">{user.department}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg">
              <span className="text-xs text-slate-500">Status</span>
              <p className="text-green-600 font-semibold flex items-center gap-2">
                <span className="h-2 w-2 bg-green-500 rounded-full"></span>{" "}
                {user.status}
              </p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg">
              <span className="text-xs text-slate-500">Joined Date</span>
              <p className="text-slate-900 font-semibold">{user.joinedDate}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg">
              <span className="text-xs text-slate-500">Employee ID</span>
              <p className="text-slate-900 font-semibold">EMP-90210</p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Bottom Section: Simplified Activity/Alias Tables */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="font-semibold text-slate-900">Recent Activity</h3>
        </div>
        <div className="p-0">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-widest">
              <tr>
                <th className="px-6 py-3">Action</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium">
                  Updated login credentials
                </td>
                <td className="px-6 py-4 text-slate-500">2 hours ago</td>
                <td className="px-6 py-4 text-right">
                  <span className="text-blue-600 bg-blue-50 px-2 py-1 rounded text-xs">
                    System
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium">
                  Accessed Workplace Dashboard
                </td>
                <td className="px-6 py-4 text-slate-500">Yesterday</td>
                <td className="px-6 py-4 text-right">
                  <span className="text-slate-600 bg-slate-100 px-2 py-1 rounded text-xs">
                    User
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserProfileLayout;
