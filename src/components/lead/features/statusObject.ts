export interface LeadStatus {
  id: number;
  name: string;
  sub_name?: string;
  sort_order?: number;
  stage_id?: number;
  is_active?: boolean;
}

export const DefaultLeadStatus: LeadStatus = {
  id: 1,
  name: "New",
};
