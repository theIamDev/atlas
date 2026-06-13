"use client";

import React from "react";
import { LeadCard } from "@/components/lead/ui/leadListing/leadCard";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { cn } from "@/packages/tailwindClassnameMergeLib";

interface LeadCardContainerProps {
  leads: any[];
  hasLeads: boolean;
  selectedLeads: number[]; // Added to track selection state
  handleToggleLeadSelection: (id: number) => void;
  pagination: {
    current_page: number;
    total_pages: number;
    total_items: number;
  };
  onPageChange: (page: number) => void;
}

const LeadCardContainer: React.FC<LeadCardContainerProps> = ({
  leads,
  hasLeads,
  selectedLeads,
  handleToggleLeadSelection,
  pagination,
  onPageChange,
}) => {
  const { current_page, total_pages } = pagination;

  return (
    <div className="flex flex-col gap-8">
      {/* Cards Grid: Auto-responsive for phone and tablet */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {hasLeads ? (
          leads.map((lead, index) => (
            <LeadCard
              key={lead.id}
              idx={index}
              lead={lead}
              isSelected={selectedLeads.includes(parseInt(lead.id))}
              onToggle={() => handleToggleLeadSelection(parseInt(lead.id))}
            />
          ))
        ) : (
          <div className="col-span-full h-80 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
            <p className="text-slate-400 font-medium">
              No leads found in this view
            </p>
            <p className="text-xs text-slate-400">Try removing some filters.</p>
          </div>
        )}
      </div>

      {/* Modern Compact Pagination */}
      {total_pages > 1 && (
        <div className="flex flex-col items-center gap-4 py-6 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
              Page {current_page} of {total_pages}
            </p>
          </div>

          <Pagination className="w-auto mx-0">
            <PaginationContent className="gap-1">
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (current_page > 1) onPageChange(current_page - 1);
                  }}
                  className={cn(
                    "h-10 w-10 p-0 flex items-center justify-center border-slate-200 rounded-xl hover:bg-white active:scale-90 transition-all",
                    current_page === 1 && "pointer-events-none opacity-30"
                  )}
                />
              </PaginationItem>

              {/* Responsive Page Numbers */}
              {Array.from({ length: total_pages }, (_, i) => i + 1)
                .filter(
                  (p) =>
                    p === 1 ||
                    p === total_pages ||
                    (p >= current_page - 1 && p <= current_page + 1)
                )
                .map((pageNumber, i, arr) => {
                  const showEllipsis = i > 0 && pageNumber - arr[i - 1] > 1;
                  return (
                    <React.Fragment key={pageNumber}>
                      {showEllipsis && (
                        <PaginationItem className="hidden sm:block">
                          <PaginationEllipsis className="text-slate-300" />
                        </PaginationItem>
                      )}
                      <PaginationItem
                        className={cn(
                          "hidden sm:block",
                          pageNumber === current_page && "block" // Always show current page even on mobile
                        )}
                      >
                        <PaginationLink
                          href="#"
                          isActive={pageNumber === current_page}
                          onClick={(e) => {
                            e.preventDefault();
                            onPageChange(pageNumber);
                          }}
                          className={cn(
                            "h-10 w-10 rounded-xl border-slate-200 transition-all font-bold text-xs",
                            pageNumber === current_page
                              ? "bg-slate-900 border-slate-900 text-white shadow-lg shadow-slate-200"
                              : "hover:bg-white text-slate-500"
                          )}
                        >
                          {pageNumber}
                        </PaginationLink>
                      </PaginationItem>
                    </React.Fragment>
                  );
                })}

              <PaginationItem>
                <PaginationNext
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (current_page < total_pages)
                      onPageChange(current_page + 1);
                  }}
                  className={cn(
                    "h-10 w-10 p-0 flex items-center justify-center border-slate-200 rounded-xl hover:bg-white active:scale-90 transition-all",
                    current_page === total_pages &&
                      "pointer-events-none opacity-30"
                  )}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  );
};

export default LeadCardContainer;
