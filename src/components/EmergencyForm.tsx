import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MediaUpload } from "@/components/MediaUpload";
import { CategoryBadge } from "@/components/CategoryBadge";
import { SeverityBadge } from "@/components/SeverityBadge";
import { analyzeEmergency, createEmergencyReport } from "@/lib/emergency";
import type { EmergencyAnalysis, EmergencyCategory } from "@/types/emergency";
import { Loader2, Send, AlertTriangle, MapPin, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface EmergencyFormProps {
  onReportCreated?: (reportId: string) => void;
}

export function EmergencyForm({ onReportCreated }: EmergencyFormProps) {
  const navigate = useNavigate();
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [analysis, setAnalysis] = useState<EmergencyAnalysis | null>(null);

  const handleAnalyze = async () => {
    if (!description.trim()) {
      toast.error("Please describe the emergency");
      return;
    }

    setIsAnalyzing(true);
    try {
      const result = await analyzeEmergency(description, files.length > 0);
      setAnalysis(result);
      toast.success("Emergency analyzed successfully");
    } catch (error) {
      console.error("Analysis failed:", error);
      toast.error("Failed to analyze emergency. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSubmit = async () => {
    if (!analysis) {
      toast.error("Please analyze the emergency first");
      return;
    }

    setIsSubmitting(true);
    try {
      const report = await createEmergencyReport(
        description,
        location || undefined,
        undefined,
        undefined,
        analysis.categories as EmergencyCategory[],
        analysis.severity,
        analysis.aiMessage,
        []
      );

      toast.success("Emergency report submitted!");
      
      if (onReportCreated) {
        onReportCreated(report.id);
      } else {
        navigate(`/track/${report.id}`);
      }
    } catch (error) {
      console.error("Submit failed:", error);
      toast.error("Failed to submit report. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="description" className="text-base font-medium flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-primary" />
          Describe the Emergency
        </Label>
        <Textarea
          id="description"
          placeholder="Describe what's happening in detail. Include: what you see, any injuries, number of people involved, potential dangers..."
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            setAnalysis(null); // Reset analysis when description changes
          }}
          className="min-h-[150px] text-base resize-none"
          disabled={isAnalyzing || isSubmitting}
        />
      </div>

      {/* Location */}
      <div className="space-y-2">
        <Label htmlFor="location" className="text-base font-medium flex items-center gap-2">
          <MapPin className="h-4 w-4 text-primary" />
          Location (Optional)
        </Label>
        <Input
          id="location"
          placeholder="Enter address or landmark"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          disabled={isAnalyzing || isSubmitting}
        />
      </div>

      {/* Media Upload */}
      <div className="space-y-2">
        <Label className="text-base font-medium">
          Upload Evidence (Optional)
        </Label>
        <MediaUpload onFilesChange={setFiles} />
      </div>

      {/* Analyze Button */}
      {!analysis && (
        <Button
          onClick={handleAnalyze}
          disabled={!description.trim() || isAnalyzing}
          className="w-full h-14 text-lg font-semibold shadow-button"
          size="lg"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Analyzing Emergency...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-5 w-5" />
              Analyze with AI
            </>
          )}
        </Button>
      )}

      {/* Analysis Results */}
      {analysis && (
        <div className="animate-slide-up space-y-4">
          <div className="p-6 rounded-xl bg-gradient-card border border-border">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Analysis Results
            </h3>

            {/* Categories */}
            <div className="mb-4">
              <p className="text-sm text-muted-foreground mb-2">
                Emergency Services Required:
              </p>
              <div className="flex flex-wrap gap-2">
                {analysis.categories.map((category) => (
                  <CategoryBadge key={category} category={category as EmergencyCategory} size="lg" />
                ))}
              </div>
            </div>

            {/* Severity */}
            <div className="mb-4">
              <p className="text-sm text-muted-foreground mb-2">Severity Level:</p>
              <SeverityBadge severity={analysis.severity} size="lg" />
            </div>

            {/* Confidence */}
            <div className="mb-4">
              <p className="text-sm text-muted-foreground mb-2">AI Confidence:</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={cn(
                      "h-full transition-all duration-500",
                      analysis.confidence >= 0.8 && "bg-severity-low",
                      analysis.confidence >= 0.5 && analysis.confidence < 0.8 && "bg-severity-medium",
                      analysis.confidence < 0.5 && "bg-severity-high"
                    )}
                    style={{ width: `${analysis.confidence * 100}%` }}
                  />
                </div>
                <span className="text-sm font-medium">
                  {Math.round(analysis.confidence * 100)}%
                </span>
              </div>
            </div>

            {/* AI Message */}
            <div>
              <p className="text-sm text-muted-foreground mb-2">
                Generated Alert Message:
              </p>
              <div className="p-4 rounded-lg bg-muted/50 border border-border">
                <pre className="text-sm whitespace-pre-wrap font-mono">
                  {analysis.aiMessage}
                </pre>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full h-14 text-lg font-semibold shadow-button glow-pulse"
            size="lg"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Sending Alert...
              </>
            ) : (
              <>
                <Send className="mr-2 h-5 w-5" />
                Send Emergency Alert
              </>
            )}
          </Button>

          {/* Re-analyze option */}
          <Button
            variant="ghost"
            onClick={() => setAnalysis(null)}
            className="w-full"
            disabled={isSubmitting}
          >
            Re-analyze Description
          </Button>
        </div>
      )}
    </div>
  );
}
