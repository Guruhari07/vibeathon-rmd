import { supabase } from "@/integrations/supabase/client";
import type { EmergencyReport, EmergencyAnalysis, EmergencyCategory, SeverityLevel } from "@/types/emergency";

export async function analyzeEmergency(
  description: string,
  hasMedia: boolean
): Promise<EmergencyAnalysis> {
  const { data, error } = await supabase.functions.invoke("analyze-emergency", {
    body: { description, hasMedia },
  });

  if (error) {
    console.error("Failed to analyze emergency:", error);
    throw new Error(error.message || "Failed to analyze emergency");
  }

  return data as EmergencyAnalysis;
}

export async function createEmergencyReport(
  description: string,
  location: string | undefined,
  latitude: number | undefined,
  longitude: number | undefined,
  categories: EmergencyCategory[],
  severity: SeverityLevel,
  aiMessage: string,
  mediaUrls: string[] = []
): Promise<EmergencyReport> {
  const { data, error } = await supabase
    .from("emergency_reports")
    .insert({
      description,
      location,
      latitude,
      longitude,
      categories,
      severity,
      ai_message: aiMessage,
      media_urls: mediaUrls,
      status: "received",
    })
    .select()
    .single();

  if (error) {
    console.error("Failed to create emergency report:", error);
    throw new Error("Failed to submit emergency report");
  }

  return data as EmergencyReport;
}

export async function getEmergencyReport(id: string): Promise<EmergencyReport | null> {
  const { data, error } = await supabase
    .from("emergency_reports")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("Failed to fetch emergency report:", error);
    return null;
  }

  return data as EmergencyReport | null;
}

export function subscribeToEmergencyUpdates(
  reportId: string,
  callback: (report: EmergencyReport) => void
) {
  const channel = supabase
    .channel(`emergency_${reportId}`)
    .on(
      "postgres_changes",
      {
        event: "UPDATE",
        schema: "public",
        table: "emergency_reports",
        filter: `id=eq.${reportId}`,
      },
      (payload) => {
        callback(payload.new as EmergencyReport);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}
