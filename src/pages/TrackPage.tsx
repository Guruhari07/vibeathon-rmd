import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getEmergencyReport, subscribeToEmergencyUpdates } from "@/lib/emergency";
import { StatusTracker } from "@/components/StatusTracker";
import { CategoryBadge } from "@/components/CategoryBadge";
import { SeverityBadge } from "@/components/SeverityBadge";
import { Button } from "@/components/ui/button";
import type { EmergencyReport, EmergencyCategory } from "@/types/emergency";
import { ArrowLeft, Clock, MapPin, FileText, AlertTriangle, Loader2 } from "lucide-react";
import { format } from "date-fns";

export default function TrackPage() {
  const { id } = useParams<{ id: string }>();
  const [report, setReport] = useState<EmergencyReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchReport = async () => {
      setLoading(true);
      const data = await getEmergencyReport(id);
      if (data) {
        setReport(data);
      } else {
        setError("Emergency report not found");
      }
      setLoading(false);
    };

    fetchReport();

    // Subscribe to real-time updates
    const unsubscribe = subscribeToEmergencyUpdates(id, (updatedReport) => {
      setReport(updatedReport);
    });

    return () => {
      unsubscribe();
    };
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading emergency status...</p>
        </div>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <AlertTriangle className="h-16 w-16 text-destructive mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Report Not Found</h1>
          <p className="text-muted-foreground mb-6">
            {error || "The emergency report you're looking for doesn't exist."}
          </p>
          <Link to="/">
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-5 w-5" />
            <span>Back</span>
          </Link>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>Reported {format(new Date(report.created_at), "MMM d, yyyy 'at' h:mm a")}</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Emergency ID Banner */}
        <div className="glass rounded-2xl p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Emergency ID</p>
              <p className="font-mono text-lg">{report.id.slice(0, 8).toUpperCase()}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {report.categories.map((category) => (
                <CategoryBadge key={category} category={category as EmergencyCategory} size="lg" />
              ))}
              <SeverityBadge severity={report.severity} size="lg" />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Status Tracker */}
          <div className="glass rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Response Status
            </h2>
            <StatusTracker currentStatus={report.status} />
          </div>

          {/* Report Details */}
          <div className="space-y-6">
            {/* Description */}
            <div className="glass rounded-2xl p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Incident Description
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {report.description}
              </p>
            </div>

            {/* Location */}
            {report.location && (
              <div className="glass rounded-2xl p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Location
                </h2>
                <p className="text-muted-foreground">{report.location}</p>
              </div>
            )}

            {/* AI Message */}
            {report.ai_message && (
              <div className="glass rounded-2xl p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-primary" />
                  Alert Sent to Responders
                </h2>
                <div className="p-4 rounded-lg bg-muted/50 border border-border">
                  <pre className="text-sm whitespace-pre-wrap font-mono text-muted-foreground">
                    {report.ai_message}
                  </pre>
                </div>
                <p className="text-xs text-muted-foreground mt-3">
                  Timestamp: {format(new Date(report.created_at), "yyyy-MM-dd HH:mm:ss 'UTC'")}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Report Another */}
        <div className="mt-12 text-center">
          <Link to="/">
            <Button variant="outline" size="lg">
              <AlertTriangle className="mr-2 h-4 w-4" />
              Report Another Emergency
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
