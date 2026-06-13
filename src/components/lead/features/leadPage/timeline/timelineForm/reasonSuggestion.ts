/**
 * Professional Canned Responses for Lead Management
 * Structured to provide high-velocity updates for Sales Teams.
 */
export const REASON_SUGGESTIONS: Record<string, string[]> = {
  New: [
    "Lead claimed; initial review started",
    "Checking lead history/duplicates",
    "High priority lead - immediate outreach",
  ],
  "In Queue": [
    "Added to morning call list",
    "Waiting for specific time-slot request",
    "Deferred to evening outreach",
  ],
  "Attempting Contact": [
    "RNR (Ring No Response)",
    "Phone Switched Off",
    "Number Busy / Call Later",
    "Left Voicemail",
    "WhatsApp message sent",
  ],
  "Follow-up Scheduled": [
    "Asked to call back tomorrow",
    "Needs time to discuss with family",
    "Travelling - Call next week",
    "Awaiting salary/funds credit",
  ],
  "Contacted / Qualified": [
    "Initial discovery call completed",
    "Confirmed interest & basic budget",
    "Matches target demographic/persona",
  ],
  "Requirement Confirmed": [
    "Specific unit/configuration selected",
    "Detailed requirement doc prepared",
    "Location and timeline finalized",
  ],
  "Meeting / Visit Scheduled": [
    "Site visit confirmed for weekend",
    "Video call scheduled for walkthrough",
    "Meeting set at office location",
  ],
  "Meeting / Visit Done": [
    "Positive meeting - sent proposal",
    "Client requested site revisit",
    "Meeting cancelled by client",
    "Meeting completed - awaiting decision",
  ],
  "Proposal Sent": [
    "Formal quote shared via email",
    "Shared payment plan options",
    "Sent draft agreement for review",
  ],
  Negotiation: [
    "Discussing final discount %",
    "Negotiating payment milestones",
    "Legal team reviewing terms",
  ],
  "Token / BBA Submitted": [
    "Booking amount received",
    "BBA signed and uploaded",
    "Initial documentation completed",
  ],
  "Postponed / Warming Up": [
    "Not ready - check back in 6 months",
    "Investment plan currently on hold",
    "Waiting for market improvement",
  ],
  "Closed - Won": [
    "Deal signed and funded",
    "Successfully converted",
    "Referral lead - closed quickly",
  ],
  "Closed - Lost": [
    "Lost to Competitor",
    "Budget Constraints",
    "Location Preference Mismatch",
    "Not Interested anymore",
    "Decided to rent instead of buy",
  ],
  "Invalid / Spam": [
    "Wrong Number",
    "Bot/Junk Lead",
    "Duplicate Entry",
    "Language Barrier - Non-target",
  ],
};
