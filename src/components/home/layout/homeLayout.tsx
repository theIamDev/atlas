"use client";

import React from "react";
import { PriorityTable } from "../feature/priority-table";
import KpiFeature from "../feature/kpiFeatures";

export default function HomeLayout() {
  return (
    <div className="max-w-[1600px] mx-auto space-y-8 pb-10">
      <section>
        <KpiFeature />
      </section>
      <section className="pt-6 mt-6 border-t border-border">
        <PriorityTable />
      </section>
    </div>
  );
}
