"use client";

import { useState, useMemo, useEffect } from "react";
import AnalyticsTabsHeader from "../features/header/analyticsHeader";
import AnalyticsTitleBar from "../features/analyticsTitleBar";
import FilterContainer from "../features/analyticsFilter/filterContainer_N1";
import { TABS_CONFIG } from "../features/tabAnalyticsConfig";
import { useSession } from "@/packages/auth2/client/authentication/sessionContext";

export default function AnalyticsLayout() {
  const { user } = useSession();

  const userRole = user?.role?.toLowerCase();

  const availableTabs = useMemo(() => {
    if (!userRole) return [];
    return TABS_CONFIG.filter((tab) =>
      tab.requiredPermission.some(
        (role: string) => role.toLowerCase() === userRole,
      ),
    );
  }, [userRole]);

  // 2. State for the active tab ID
  const [activeTabId, setActiveTabId] = useState<string | undefined>(
    availableTabs[0]?.id,
  );

  // 3. Sync active tab if permissions shift
  useEffect(() => {
    const isTabStillAvailable = availableTabs.find((t) => t.id === activeTabId);
    if (availableTabs.length > 0 && (!activeTabId || !isTabStillAvailable)) {
      setActiveTabId(availableTabs[0].id);
    }
  }, [availableTabs, activeTabId]);

  const activeTab = availableTabs.find((t) => t.id === activeTabId);
  const ActiveComponent = activeTab?.component;

  return (
    <div>
      <AnalyticsTitleBar />
      <div className="sticky top-[3.5rem] z-40 bg-[#F6F7F8]">
        <AnalyticsTabsHeader
          tabs={availableTabs}
          activeTabId={activeTabId || ""}
          setActiveTabId={setActiveTabId}
        />
      </div>
      <FilterContainer />
      <main className="p-6">
        {ActiveComponent ? (
          <ActiveComponent />
        ) : (
          <div className="flex items-center justify-center h-64 text-gray-500 italic">
            {!userRole
              ? "Loading permissions..."
              : "You do not have permission to view these tabs."}
          </div>
        )}
      </main>
    </div>
  );
}
