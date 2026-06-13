"use client";

import { useRef, useState } from "react";
import { useLeadProfile } from "@/components/lead/features/leadPage/context/leadProfileContext";
import LeadProfileDetails, {
  LeadProfileDetailsRef,
} from "@/components/lead/features/leadPage/profile/profileForms/leadProfileDetails";
import LeadProfileAdditionalDetails from "@/components/lead/features/leadPage/profile/profileForms/leadProfileAdditionalDetails";
import LeadProfileFixedDetails from "./profileForms/leadProfileFixedDetails";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Copy, Edit, X, Save } from "@/components/ui/icons";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const LeadProfile = () => {
  const { leadProfile } = useLeadProfile();
  const [isEditing, setIsEditing] = useState(false);
  const leadProfileDetailsRef = useRef<LeadProfileDetailsRef>(null);

  const handleSave = () => {
    if (isEditing && leadProfileDetailsRef.current) {
      leadProfileDetailsRef.current.submit();
      setIsEditing(false);
    }
  };

  // Logic to handle missing status
  const statusName = leadProfile?.lead_status?.name;
  const isStatusAvailable = !!statusName;

  return (
    <div className="py-4">
      <div className="flex md:flex-row flex-col gap-2 mx-2 items-stretch">
        <div className="md:w-1/3 h-full">
          <Card className="mb-2 shadow-none h-full">
            <CardHeader className="space-y-0 py-4 border-b flex-row justify-between">
              <div className="flex items-center justify-between w-full">
                <div className="flex gap-2 items-center">
                  <h6 className="font-semibold flex items-center">
                    Lead #{" "}
                    <span className="text-sky-600 ml-1">
                      {leadProfile?.id || "---"}
                    </span>
                    <button
                      className="ml-2 active:scale-90 transition-transform"
                      onClick={() =>
                        leadProfile?.id &&
                        navigator.clipboard.writeText(leadProfile.id.toString())
                      }
                    >
                      <Copy color="gray" size={14} />
                    </button>
                  </h6>

                  <Badge
                    variant="secondary"
                    className={`text-[10px] px-2 py-0.5 font-medium transition-colors ${
                      isStatusAvailable
                        ? "bg-green-600 text-white hover:bg-green-700"
                        : "bg-slate-200 text-slate-500 hover:bg-slate-300"
                    }`}
                  >
                    {statusName || "No Status"}
                  </Badge>
                </div>

                <div className="flex items-center">
                  {!isEditing ? (
                    <TooltipProvider delayDuration={200}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            onClick={() => setIsEditing(true)}
                            className="p-1 hover:bg-slate-100 rounded-md transition-colors"
                          >
                            <Edit
                              size={16}
                              className="text-slate-400 hover:text-slate-600"
                            />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent className="bg-slate-800 text-white border-none">
                          <p className="text-xs">Edit Profile</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  ) : (
                    <div className="flex items-center gap-1">
                      <TooltipProvider delayDuration={200}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button
                              onClick={() => setIsEditing(false)}
                              className="p-1 hover:bg-red-50 rounded-md transition-colors group"
                            >
                              <X
                                size={18}
                                className="text-slate-400 group-hover:text-red-600"
                              />
                            </button>
                          </TooltipTrigger>
                          <TooltipContent className="bg-red-600 text-white border-none">
                            <p className="text-xs">Cancel Changes</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>

                      <TooltipProvider delayDuration={200}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button
                              onClick={handleSave}
                              className="p-1 hover:bg-sky-50 rounded-md transition-colors group"
                            >
                              <Save
                                size={16}
                                className="text-slate-400 group-hover:text-sky-600"
                              />
                            </button>
                          </TooltipTrigger>
                          <TooltipContent className="bg-sky-600 text-white border-none">
                            <p className="text-xs">Save Profile</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="pb-4">
              <LeadProfileDetails
                isEditing={isEditing}
                ref={leadProfileDetailsRef}
              />
            </CardContent>
          </Card>

          <Card className="shadow-none h-full">
            <CardContent className="py-4 px-6 text-sm">
              <LeadProfileFixedDetails />
            </CardContent>
          </Card>
        </div>

        <div className="md:w-2/3">
          <LeadProfileAdditionalDetails />
        </div>
      </div>
    </div>
  );
};

export default LeadProfile;
