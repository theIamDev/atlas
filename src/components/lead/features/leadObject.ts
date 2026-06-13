import { getFromLeadPayload, setInLeadPayload } from "@/packages/localStorage";
import { useScreenSize } from "@/packages/responsiveLib/useResponsiveLib";

export function useLeadListViewMode() {
  const currentScreenSize = useScreenSize();
  if (currentScreenSize === "mobile") return "grid";

  return getFromLeadPayload("viewMode") || "list";
}

export interface Lead {
  img?: string;
  location?: string;
  id: string;
  name: string;
  created_dt: string;
  lead_status: { id: string; name: string };
  isSelected: boolean;
  assigned_to: { id: number; name: string };
  brokerage?: number;
  contact?: string;
  email?: string;
  follow_up_current_status?: string;
  golden?: string;
  hash_key?: string;
  interested_in?: string;
  last_updated_dt: string;
  lead_type?: string;
  priority?: string;
  product_code?: string;
  product_type?: string;
  query?: string;
  recieved_date?: string;
  revenue?: number;
  sess_id?: number;
  source?: string;
  source_assigned?: string;
  budget?: string;
}

export interface LeadsResponse {
  data: Lead[];
  errors?: string;
  message?: string;
  meta: {
    api_version?: string;
    pagination: {
      current_page: number;
      total_pages: number;
      total_items: number;
    };
    success?: boolean;
  };
}

export const DefaultLeadsResponse: LeadsResponse = {
  data: [],
  message: "",
  meta: {
    pagination: {
      current_page: 1,
      total_pages: 1,
      total_items: 0,
    },
  },
};

export const DefaultLead: Lead = {
  id: "0",
  name: "Default",
  email: "example@gmail.com",
  contact: "+91 9876543210",
  budget: "00",
  created_dt: "1970-01-01T00:00:00Z",
  lead_status: { id: "", name: "None" },
  isSelected: false,
  img: "/base/profile.webp",
  location: "Unknown",
  assigned_to: { id: 0, name: "Unassigned" },
  brokerage: undefined,
  follow_up_current_status: "Not Started",
  golden: "No",
  hash_key: "",
  interested_in: "Unknown",
  last_updated_dt: "1970-01-01T00:00:00Z",
  lead_type: "General",
  priority: "Low",
  product_code: "0000",
  product_type: "None",
  query: "No query",
  recieved_date: "1970-01-01",
  revenue: 0,
  sess_id: undefined,
  source: "Unknown",
  source_assigned: "None",
};

export const DEFAULTURL = "?page=1&per_page=20";

export async function get_priority_list() {
  return [
    { id: "cold", value: "Cold" },
    { id: "warm", value: "Warm" },
    { id: "hot", value: "Hot" },
  ];
}

export async function get_state_list() {
  return [
    { id: "active", value: "Active" },
    { id: "closed", value: "Closed" },
    { id: "archived", value: "Archived" },
  ];
}

export function get_selected_leads(LeadsResponse: LeadsResponse) {
  return (
    LeadsResponse?.data
      ?.filter((lead) => lead.isSelected)
      .map((lead) => lead.id) || []
  );
}

export function get_favourite_leads(LeadsResponse: LeadsResponse) {
  const favouriteLeads = getFromLeadPayload("savedLeads");
  return LeadsResponse?.data?.filter((lead) =>
    favouriteLeads?.includes(lead.id)
  );
}

export function toggle_lead_list_view(currentView: string) {
  const newView = currentView === "mobile" ? "desktop" : "mobile";
  setInLeadPayload("viewMode", newView);
  return newView;
}
