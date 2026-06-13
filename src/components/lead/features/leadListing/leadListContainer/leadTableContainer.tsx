"use client";

import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import LeadRow from "@/components/lead/ui/leadListing/leadRow";
import { cn } from "@/packages/tailwindClassnameMergeLib";
import { Checkbox } from "@/components/ui/checkbox";

interface LeadTableContainerProps {
  leads: any[];
  pagination: {
    current_page: number;
    total_pages: number;
    total_items: number;
  };
  onPageChange: (page: number) => void;
  selectedLeads: number[];
  selectAll: boolean;
  handleSelectAll: (checked: boolean) => void;
  handleToggleLeadSelection: (id: number) => void;
  hasLeads: boolean;
}

const LeadTableContainer: React.FC<LeadTableContainerProps> = ({
  leads,
  pagination,
  onPageChange,
  selectedLeads,
  selectAll,
  handleSelectAll,
  handleToggleLeadSelection,
  hasLeads,
}) => {
  const { current_page, total_pages, total_items } = pagination;

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-slate-50/50">
            <TableRow className="hover:bg-transparent border-slate-100">
              <TableHead className="w-[50px] px-4">
                <Checkbox
                  checked={selectAll}
                  onCheckedChange={(checked) => handleSelectAll(!!checked)}
                  className="translate-y-[2px] border-slate-300 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                />
              </TableHead>
              <TableHead className="w-[300px] py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Lead Information
              </TableHead>
              <TableHead className="text-center py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Status
              </TableHead>
              <TableHead className="text-center py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Priority
              </TableHead>
              <TableHead className="py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Creation Date
              </TableHead>
              <TableHead className="text-right py-4 pr-6 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {hasLeads ? (
              leads.map((lead) => (
                <LeadRow
                  key={lead.id}
                  lead={lead}
                  isSelected={selectedLeads.includes(parseInt(lead.id))}
                  onToggle={() => handleToggleLeadSelection(parseInt(lead.id))}
                />
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-72 text-center">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <p className="text-sm font-medium text-slate-900">
                      No leads found
                    </p>
                    <p className="text-xs text-slate-500">
                      Try adjusting your filters to find what you&apos;re
                      looking for.
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination & Counter */}
      {total_pages > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2 pb-10">
          <div className="text-sm text-slate-500 font-medium">
            Showing{" "}
            <span className="text-slate-900 font-bold">{leads.length}</span> of{" "}
            <span className="text-slate-900 font-bold">{total_items}</span>{" "}
            leads
          </div>

          {total_pages > 1 && (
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
                      "h-9 px-3 border-slate-200 hover:bg-slate-50 transition-colors",
                      current_page === 1 && "pointer-events-none opacity-40"
                    )}
                  />
                </PaginationItem>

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
                          <PaginationItem>
                            <PaginationEllipsis className="text-slate-400" />
                          </PaginationItem>
                        )}
                        <PaginationItem>
                          <PaginationLink
                            href="#"
                            isActive={pageNumber === current_page}
                            onClick={(e) => {
                              e.preventDefault();
                              onPageChange(pageNumber);
                            }}
                            className={cn(
                              "h-9 w-9 border-slate-200 transition-all",
                              pageNumber === current_page
                                ? "bg-blue-600 border-blue-600 text-white hover:bg-blue-700 hover:text-white"
                                : "hover:bg-slate-50 text-slate-600"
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
                      "h-9 px-3 border-slate-200 hover:bg-slate-50 transition-colors",
                      current_page === total_pages &&
                        "pointer-events-none opacity-40"
                    )}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </div>
      )}
    </div>
  );
};

export default LeadTableContainer;
