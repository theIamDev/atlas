"use client";

import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Phone, ArrowRight, Zap, Clock, Info } from "lucide-react";

type Lead = {
  id: string;
  name: string;
  avatar: string;
  type: "Hot/API" | "Bulk" | "Referral";
  intentScore: number;
  timeSinceAssigned: string;
  priorityReason: string;
  status: "New" | "Contacted" | "Qualified";
};

// Kept empty as requested
const MOCK_LEADS: Lead[] = [];

export function PriorityTable() {
  return (
    <Card className="col-span-full border-none shadow-none md:border md:shadow-sm">
      <CardHeader className="px-4 md:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <CardTitle className="text-lg md:text-xl flex items-center gap-2">
              <Zap className="h-5 w-5 text-yellow-500 fill-yellow-500" />
              Power 10: Top Leads
            </CardTitle>
            <CardDescription className="text-xs md:text-sm">
              Prioritized by intent and SLA. Clear this list before 12:00 PM.
            </CardDescription>
          </div>
          <Link href="/lead" passHref>
            <Button variant="outline" size="sm" className="w-full sm:w-auto">
              View All Backlog
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </CardHeader>

      <CardContent className="p-0 md:p-6">
        {MOCK_LEADS.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="bg-muted rounded-full p-4 mb-4">
              <Zap className="h-8 w-8 text-muted-foreground/40" />
            </div>
            <p className="text-muted-foreground font-medium">
              No priority leads found
            </p>
            <p className="text-xs text-muted-foreground">
              You&apos;re all caught up for now!
            </p>
          </div>
        ) : (
          <>
            {/* --- MOBILE LIST VIEW --- */}
            <div className="block md:hidden divide-y border-t">
              {MOCK_LEADS.map((lead) => (
                <div
                  key={lead.id}
                  className="p-4 space-y-4 active:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={lead.avatar} alt={lead.name} />
                        <AvatarFallback>
                          {lead.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-bold text-sm">{lead.name}</p>
                        <Badge
                          variant={
                            lead.type === "Hot/API"
                              ? "destructive"
                              : "secondary"
                          }
                          className="text-[10px] px-1.5 py-0"
                        >
                          {lead.type}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-[10px] text-muted-foreground uppercase font-bold">
                        <Clock className="h-3 w-3" />
                        {lead.timeSinceAssigned}
                      </div>
                      <div className="text-sm font-black text-orange-600">
                        {lead.intentScore}% Intent
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs bg-muted/50 p-2.5 rounded-lg">
                    <Info className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                    <span className="text-muted-foreground italic">
                      {lead.priorityReason}
                    </span>
                  </div>

                  <Button className="w-full bg-blue-600 hover:bg-blue-700 h-11 shadow-md">
                    <Phone className="mr-2 h-4 w-4" />
                    Contact Lead
                  </Button>
                </div>
              ))}
            </div>

            {/* --- DESKTOP TABLE VIEW --- */}
            <div className="hidden md:block">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Lead Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Intent</TableHead>
                    <TableHead>Wait Time</TableHead>
                    <TableHead>Priority Reason</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {MOCK_LEADS.map((lead) => (
                    <TableRow key={lead.id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={lead.avatar} alt={lead.name} />
                            <AvatarFallback>
                              {lead.name.substring(0, 2).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <span>{lead.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            lead.type === "Hot/API"
                              ? "destructive"
                              : "secondary"
                          }
                        >
                          {lead.type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="font-bold">{lead.intentScore}</span>
                          <div className="w-16 h-1.5 bg-secondary rounded-full overflow-hidden">
                            <div
                              className={`h-full ${
                                lead.intentScore > 90
                                  ? "bg-red-500"
                                  : "bg-orange-400"
                              }`}
                              style={{ width: `${lead.intentScore}%` }}
                            />
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {lead.timeSinceAssigned}
                      </TableCell>
                      <TableCell className="text-sm italic">
                        {lead.priorityReason}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          size="sm"
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          <Phone className="mr-2 h-3.5 w-3.5" />
                          Contact
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
