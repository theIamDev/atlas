import React, { Suspense } from "react";
import dynamic from "next/dynamic";
import TimelineFormTopBar from "./timelineForm/timelineFormTopBar";
import TimelineTopbar from "./timelineComponent/timelineTopbar";

// Skeleton loaders improve Perceived Performance
const FormSkeleton = () => (
  <div className="h-96 w-full animate-pulse bg-slate-100 rounded-2xl" />
);
const FeedSkeleton = () => (
  <div className="h-[600px] w-full animate-pulse bg-slate-50 rounded-2xl" />
);

// Dynamically import client components
// If these use 'export default', this syntax is correct:
const TimelineFormV2 = dynamic(() => import("./timelineForm/timelineFormV2"), {
  ssr: false,
  loading: () => <FormSkeleton />,
});

const TimelineContainer = dynamic(
  () => import("./timelineComponent/timelineContainer"),
  {
    ssr: false,
    loading: () => <FeedSkeleton />,
  },
);

const LeadTimeLine = () => {
  return (
    <div className="w-full min-h-screen px-0 py-3 md:p-6 lg:p-8">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-10 gap-6 items-start">
        {/* LEFT COLUMN: Update Form */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24 bg-white border border-slate-200 rounded-[1.5rem] shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-100">
              <TimelineFormTopBar />
            </div>
            <div className="p-6">
              <TimelineFormV2 />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Activity Feed */}
        <div className="lg:col-span-6 h-full">
          <div className="bg-white border border-slate-200 rounded-[1.5rem] shadow-sm flex flex-col min-h-[500px] lg:min-h-[calc(100vh-140px)]">
            <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50">
              <TimelineTopbar />
            </div>
            <div className="flex-1 p-4 md:p-8 overflow-y-auto">
              <TimelineContainer />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadTimeLine;
