export type EmergencyCategory = "police" | "ambulance" | "fire";

export type SeverityLevel = "low" | "medium" | "high" | "critical";

export type EmergencyStatus = 
  | "received"
  | "preparing"
  | "dispatched"
  | "onway"
  | "action"
  | "resolved";

export interface EmergencyReport {
  id: string;
  description: string;
  location?: string;
  latitude?: number;
  longitude?: number;
  categories: EmergencyCategory[];
  severity: SeverityLevel;
  status: EmergencyStatus;
  ai_message?: string;
  media_urls: string[];
  created_at: string;
  updated_at: string;
}

export interface EmergencyAnalysis {
  categories: EmergencyCategory[];
  severity: SeverityLevel;
  aiMessage: string;
  confidence: number;
}

export const STATUS_LABELS: Record<EmergencyStatus, string> = {
  received: "Request Received",
  preparing: "Preparing Response",
  dispatched: "Team Dispatched",
  onway: "On the Way",
  action: "Action in Progress",
  resolved: "Resolved",
};

export const STATUS_ORDER: EmergencyStatus[] = [
  "received",
  "preparing",
  "dispatched",
  "onway",
  "action",
  "resolved",
];

export const CATEGORY_LABELS: Record<EmergencyCategory, string> = {
  police: "Police",
  ambulance: "Ambulance",
  fire: "Fire Station",
};

export const SEVERITY_LABELS: Record<SeverityLevel, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  critical: "Critical",
};
