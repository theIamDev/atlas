"use client";

import { SegmentOne } from "./segmentOne/segmentOne";
import { SegmentTwo } from "./segmentTwo/segmentTwo";
import { SegmentThree } from "./segmentThree/segmentThree";

function OverviewTab() {
  return (
    <div className="h-screen">
      <div className="py-2">
        <SegmentOne />
      </div>
      <div className="py-2">
        <SegmentTwo />
      </div>
      <div className="py-2">
        <SegmentThree />
      </div>
    </div>
  );
}

export default OverviewTab;
