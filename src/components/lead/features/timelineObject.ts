export interface TimelineEvents {
  eventname: string;
  date: string;
  description: string;
  username: string;
  category: string;
}

export const DefaultLeadStatus: TimelineEvents = {
  eventname: "",
  date: "",
  description: "",
  username: "",
  category: "",
};
