"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { useApiContext } from "@/packages/apiServices/apiContext";
import { apiPaths } from "@/components/lead/urls";

interface ImportData {
  sess_id: string;
  load_type: string;
  load_status: boolean;
  source_name: string;
  load_timestamp: string;
  count: number;
}

const BulkImportMainPage = () => {
  const [imports, setImports] = useState<ImportData[]>([]);
  const [loading, setLoading] = useState(true);
  const { callApi } = useApiContext();
  const { toast } = useToast();

  useEffect(() => {
    const fetchImports = async () => {
      try {
        const result = await callApi({
          method: "GET",
          server: "BACKEND",
          endpoint: `${apiPaths.LEAD_LDCNTRL}?load_type=bulk entry`,
        });
        if (Array.isArray(result?.data)) {
          setImports(result.data);
        } else {
          toast({ title: "No records found", variant: "default" });
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        toast({ title: "Failed to fetch imports", variant: "destructive" });
      } finally {
        setLoading(false);
      }
    };

    fetchImports();
  }, [callApi, toast]);

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Imported Files</h2>
          <Button className="bg-blue-500 hover:bg-blue-600 text-white">
            <Link href="./bulk/create">+ New Import</Link>
          </Button>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Session ID</TableHead>
                <TableHead>Load Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Source Name</TableHead>
                <TableHead>Timestamp</TableHead>
                <TableHead>Count</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-4">
                    Loading data...
                  </TableCell>
                </TableRow>
              ) : imports.length > 0 ? (
                imports.map((item) => (
                  <TableRow key={item.sess_id}>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Link
                          href={`./?sess_id=${item.sess_id}`}
                          className="text-blue-600 underline"
                        >
                          {item.sess_id}
                        </Link>
                        <a
                          href={`./?sess_id=${item.sess_id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink size={16} className="text-blue-600" />
                        </a>
                      </div>
                    </TableCell>
                    <TableCell>{item.load_type}</TableCell>
                    <TableCell>
                      {item.load_status ? (
                        <span className="text-green-600">Success</span>
                      ) : (
                        <span className="text-red-600">Failed</span>
                      )}
                    </TableCell>
                    <TableCell>{item.source_name}</TableCell>
                    <TableCell>
                      {new Date(item.load_timestamp).toLocaleString()}
                    </TableCell>
                    <TableCell>{item.count}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-4">
                    No records found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default BulkImportMainPage;
