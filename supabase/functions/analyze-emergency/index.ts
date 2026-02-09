import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface EmergencyAnalysis {
  categories: string[];
  severity: "low" | "medium" | "high" | "critical";
  aiMessage: string;
  confidence: number;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { description, hasMedia } = await req.json();
    
    if (!description || typeof description !== "string") {
      return new Response(
        JSON.stringify({ error: "Description is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const systemPrompt = `You are an AI emergency response classifier. Analyze the emergency description and respond with a JSON object containing:

1. "categories": Array of applicable emergency services. Must be one or more of: "police", "ambulance", "fire"
2. "severity": One of: "low", "medium", "high", "critical"
   - low: Minor incidents, no immediate danger
   - medium: Requires attention but not life-threatening
   - high: Serious incident, potential danger
   - critical: Life-threatening, requires immediate response
3. "aiMessage": A professional, structured emergency alert message that would be sent to the relevant department(s). Include:
   - Type of emergency
   - Key details from the description
   - Recommended response priority
   - Any safety warnings for responders
4. "confidence": A number between 0 and 1 indicating how confident you are in the classification

Be thorough and err on the side of caution - if unsure, classify as higher severity.
Respond ONLY with valid JSON, no other text.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { 
            role: "user", 
            content: `Emergency Description: ${description}\n\nMedia attached: ${hasMedia ? "Yes - visual evidence provided" : "No"}\n\nAnalyze this emergency and provide the JSON classification.`
          },
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again shortly." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI service quota exceeded." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error("Failed to analyze emergency");
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error("No response from AI");
    }

    // Parse the JSON response
    let analysis: EmergencyAnalysis;
    try {
      // Extract JSON from the response (in case there's extra text)
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error("No JSON found in response");
      }
      analysis = JSON.parse(jsonMatch[0]);
      
      // Validate the response structure
      if (!Array.isArray(analysis.categories) || analysis.categories.length === 0) {
        analysis.categories = ["police"]; // Default fallback
      }
      if (!["low", "medium", "high", "critical"].includes(analysis.severity)) {
        analysis.severity = "medium"; // Default fallback
      }
      if (!analysis.aiMessage) {
        analysis.aiMessage = "Emergency reported. Response team alerted.";
      }
      if (typeof analysis.confidence !== "number") {
        analysis.confidence = 0.8;
      }
    } catch (parseError) {
      console.error("Failed to parse AI response:", content);
      // Provide a sensible default
      analysis = {
        categories: ["police"],
        severity: "medium",
        aiMessage: `Emergency Report: ${description}\n\nThis incident has been flagged for review. Response team has been notified.`,
        confidence: 0.5,
      };
    }

    console.log("Emergency analyzed:", { description: description.substring(0, 50), analysis });

    return new Response(
      JSON.stringify(analysis),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("analyze-emergency error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
