"use client";

import React, { useCallback, useState } from "react";
import { useApiContext } from "@/packages/apiServices/apiContext";
import { useToast } from "@/components/ui/use-toast";
import { apiPaths } from "@/components/lead/urls";
import { useSearchParams } from "next/navigation";
import { Download, FileSpreadsheet, Loader2, Users } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface LeadExportProps {
  totalCount: number;
}

const LeadExport: React.FC<LeadExportProps> = ({ totalCount }) => {
  const { toast } = useToast();
  const { callApi } = useApiContext();
  const [isFetching, setIsFetching] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const searchParams = useSearchParams();
  const query = searchParams.toString();

  const handleExport = useCallback(async () => {
    setIsFetching(true);
    try {
      const result = await callApi({
        method: "GET",
        server: "BACKEND",
        endpoint: `${apiPaths.LEAD_EXPORT}?${query}`,
        responseType: "blob",
      });

      if (!(result instanceof Blob)) {
        throw new Error("API did not return a file stream");
      }

      const url = window.URL.createObjectURL(result);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `leads_export_${new Date().toISOString().split("T")[0]}.csv`,
      );
      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url);

      toast({
        title: "Export Successful",
        description: `${totalCount} leads have been exported.`,
      });
      setIsOpen(false);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Export Failed",
        description: "The server could not generate your file.",
      });
    } finally {
      setIsFetching(false);
    }
  }, [callApi, query, toast, totalCount]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="h-11 px-4 rounded-xl border-slate-200 font-bold hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-all active:scale-95"
        >
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px] rounded-3xl p-6">
        <DialogHeader className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mb-4">
            <FileSpreadsheet className="h-8 w-8 text-emerald-600" />
          </div>
          <DialogTitle className="text-xl font-black text-slate-900">
            Export Leads Data
          </DialogTitle>
          <DialogDescription className="text-slate-500 mt-2">
            Confirm the details below to generate your CSV file.
          </DialogDescription>
        </DialogHeader>

        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 my-2">
          <div className="flex items-center justify-between mb-3 pb-3 border-b border-slate-200/60">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-slate-400" />
              <span className="text-sm font-bold text-slate-700">
                Records to Export:
              </span>
            </div>
            <span className="text-lg font-black text-indigo-600">
              {totalCount.toLocaleString()}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge
              variant="secondary"
              className="bg-white border-slate-200 text-slate-600 text-[10px] py-0 px-2 uppercase font-bold"
            >
              {query ? "Filters Applied" : "Full Database"}
            </Badge>
            <Badge className="bg-emerald-100 text-emerald-700 border-transparent text-[10px] py-0 px-2 uppercase font-bold">
              CSV Format
            </Badge>
          </div>
        </div>

        <DialogFooter className="flex flex-row gap-3 sm:justify-center mt-4">
          <Button
            type="button"
            variant="ghost"
            onClick={() => setIsOpen(false)}
            className="flex-1 rounded-xl font-bold text-slate-500 hover:bg-slate-100"
            disabled={isFetching}
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleExport}
            className="flex-1 rounded-xl font-bold bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-200 transition-all"
            disabled={isFetching}
          >
            {isFetching ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing
              </>
            ) : (
              "Confirm & Download"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default LeadExport;
