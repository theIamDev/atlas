"use client";

import { Suspense, useState } from "react";
import LeadList from "../features/leadListing/leadListContainer/leadList";
import {
  LeadsResponse,
  DefaultLeadsResponse,
} from "@/components/lead/features/leadObject";
import Modal from "../ui/modal";
import LeadReassignForm from "../features/forms/leadReassignForm";
import LeadSearch from "../features/leadListing/leadSearch";
import LeadFilterConatiner from "../features/leadListing/leadFilterV1/leadFilterContainer";

const LeadLayout = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [leadsResponse, setLeadResponse] =
    useState<LeadsResponse>(DefaultLeadsResponse);
  const [showReassignModal, setShowReassignModal] = useState(false);
  const [selectedLeads, setSelectedLeads] = useState<number[]>([]);
  const [showFavourites, setShowFavourites] = useState(false);
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div className="flex flex-col h-[calc(100vh-60px)]">
        {/* TopBar Component - Fixed at Top */}
        {/*
        <div className="sticky top-0 bg-white z-10 shadow-md">
          <TopBar
            LeadsResponse={leadsResponse}
            setShowReassignModal={setShowReassignModal}
            setIsLoading={setIsLoading}
            setShowFavourites={setShowFavourites}
            showFavourites={showFavourites}
          />
        </div>
        */}
        <div className="w-full flex justify-center">
          <LeadSearch />
        </div>

        <div>
          {/* Scrollable LeadList Container */}
          <LeadFilterConatiner leadCount={0} />
        </div>
        {/* Scrollable LeadList Container */}
        <div className="flex-1 overflow-y-auto  p-4">
          <LeadList
            isLoading={isLoading}
            setIsLoading={setIsLoading}
            selectedLeads={selectedLeads}
            setSelectedLeads={setSelectedLeads}
            showFavourites={showFavourites}
            setLeadResponse={setLeadResponse}
          />
        </div>

        {/* Modal Component */}
        <Modal
          isOpen={showReassignModal}
          onClose={() => setShowReassignModal(false)}
        >
          <LeadReassignForm
            leadIds={selectedLeads}
            setShowLeadReassignModal={setShowReassignModal}
          />
        </Modal>
      </div>
    </Suspense>
  );
};

export default LeadLayout;
