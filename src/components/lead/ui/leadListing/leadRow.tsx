/**
 * @path src/components/lead/ui/leadListing/leadRow.tsx
 */

import React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { TableCell, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { WhatsAppOutline, Phone, Bookmark } from "@/components/ui/icons";
import { formatDate } from "@/packages/formatDate";
import { Lead } from "@/components/lead/features/leadObject";
import Avataar from "../leadPage/avataar";
import Link from "next/link";
import { useLeadSave } from "../../hooks/useLeadSave";

interface LeadRowProps {
  lead: Lead;
  isSelected: boolean;
  onToggle: (id: number) => void;
}

const LeadRow: React.FC<LeadRowProps> = ({ lead, isSelected, onToggle }) => {
  const { isSaved, toggleSave } = useLeadSave(lead.id);

  return (
    <TableRow className="hover:bg-gray-50 transition-colors">
      {/* Selection Checkbox */}
      <TableCell className="w-[50px] p-2">
        <Checkbox
          checked={isSelected}
          onClick={() => onToggle(parseInt(lead.id))}
          className="cursor-pointer"
        />
      </TableCell>

      {/* Lead Name */}
      <TableCell className="p-2 w-[350px] overflow-hidden">
        <div className="flex items-center gap-3">
          <Link href={`/lead/${lead.id}`} className="flex-shrink-0">
            <div className="h-9 w-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-sm font-semibold text-slate-600 uppercase transition-colors hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600">
              {(lead.name || "L").trim().charAt(0)}
            </div>
          </Link>

          <div className="flex flex-col min-w-0 overflow-hidden">
            <Link
              href={`/lead/${lead.id}`}
              className="font-medium text-gray-800 hover:text-blue-600 transition-colors truncate block"
            >
              {lead.name || "Lead Name"}
            </Link>
            <p className="text-xs text-gray-500 truncate">
              {lead.contact || lead.email || "No contact info"}
            </p>
          </div>
        </div>
      </TableCell>

      {/* Status */}
      <TableCell className="text-center text-sm font-medium text-gray-600">
        <span
          className={`px-2 py-1 rounded-full ${
            lead?.lead_status?.name === "Active"
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-500"
          }`}
        >
          {lead?.lead_status?.name || "Unknown"}
        </span>
      </TableCell>

      {/* Priority */}
      <TableCell className="p-2 text-center text-sm font-medium">
        <span
          className={`px-2 py-1 rounded-full capitalize ${
            lead.priority === "hot"
              ? "bg-red-100 text-red-700"
              : lead.priority === "warm"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-green-100 text-green-700"
          }`}
        >
          {lead.priority || "Unknown"}
        </span>
      </TableCell>

      {/* Date Created */}
      <TableCell className="p-2 text-sm text-gray-600">
        {formatDate(lead.created_dt) || "Unknown Date"}
      </TableCell>

      {/* Actions */}
      <TableCell className="p-2">
        <div className="flex gap-2 justify-end">
          {/* WhatsApp Action */}
          <Button
            variant="ghost"
            className="p-2 bg-green-500/20 text-green-600 hover:bg-green-500/30 rounded-full h-fit"
          >
            <Link
              href={`https://wa.me/${lead.contact}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppOutline size={20} />
            </Link>
          </Button>

          {/* Call Action */}
          <Button
            variant="ghost"
            className="p-2 bg-blue-500/20 text-blue-600 hover:bg-blue-500/30 rounded-full h-fit"
          >
            <Link
              href={`tel:${lead.contact}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Phone size={16} />
            </Link>
          </Button>

          {/* Save Action */}
          <Button
            variant="ghost"
            className={`p-2 ${
              isSaved
                ? "bg-yellow-500/20 text-yellow-600 hover:bg-yellow-500/30"
                : "bg-gray-200 text-gray-600 hover:bg-gray-300"
            } rounded-full h-fit`}
            onClick={toggleSave}
          >
            <Bookmark
              size={16}
              className={isSaved ? "fill-yellow-600" : "fill-gray-500"}
            />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
};

export default LeadRow;
