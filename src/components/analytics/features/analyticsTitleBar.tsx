export default function AnalyticsTitleBar() {
  return (
    <div className="flex justify-between items-center px-6  w-full">
      {/* Title */}
      <h1 className="text-2xl font-semibold">Analytics</h1>

      {/* Advanced mode button */}
      <a
        href="/channel/UCl20baO2THzG24DcyvrjT9g/analytics/tab-overview/period-default/explore?entity_type=CHANNEL&entity_id=UCl20baO2THzG24DcyvrjT9g&time_period=4_weeks&explore_type=TABLE_AND_CHART&metric=EXTERNAL_VIEWS&granularity=DAY&t_metrics=EXTERNAL_VIEWS&t_metrics=EXTERNAL_WATCH_TIME&t_metrics=SUBSCRIBERS_NET_CHANGE&t_metrics=TOTAL_ESTIMATED_EARNINGS&t_metrics=VIDEO_THUMBNAIL_IMPRESSIONS&t_metrics=VIDEO_THUMBNAIL_IMPRESSIONS_VTR&dimension=VIDEO&o_column=EXTERNAL_VIEWS&o_direction=ANALYTICS_ORDER_DIRECTION_DESC"
        target="_blank"
        rel="noopener noreferrer"
      >
        {/* we can use this button in future if needed - 
        
                <button
          className="bg-gray-100 hover:bg-gray-200 text-black font-medium text-sm px-4 py-2 rounded-md transition-colors"
          title="Access groups, comparisons, filters and more customizable charts"
        >
          Advanced mode
        </button>
        
        */}
      </a>
    </div>
  );
}
