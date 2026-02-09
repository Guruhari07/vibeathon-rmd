import { Link } from "react-router-dom";
import { EmergencyForm } from "@/components/EmergencyForm";
import { Shield, Heart, Flame, Zap, Clock, MapPin, FileText, AlertTriangle } from "lucide-react";

export default function Index() {
  return (
    <div className="min-h-screen bg-gradient-hero relative overflow-hidden">
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-glow pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 border-b border-border/50 bg-card/30 backdrop-blur-lg">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 blur-xl rounded-full" />
              <div className="relative h-10 w-10 rounded-xl bg-primary flex items-center justify-center">
                <Zap className="h-6 w-6 text-primary-foreground" />
              </div>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gradient-emergency">RespondAI</h1>
              <p className="text-xs text-muted-foreground">AI Emergency Response</p>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
              <div className="h-2 w-2 rounded-full bg-severity-low animate-pulse" />
              <span>System Online</span>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <AlertTriangle className="h-4 w-4" />
            AI-Powered Emergency Response
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Report Emergencies
            <span className="block text-gradient-emergency">Instantly & Accurately</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't panic. Describe the situation, upload evidence, and our AI will instantly 
            classify your emergency and alert the right response teams.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-4 max-w-3xl mx-auto mb-12">
          <div className="glass rounded-xl p-4 flex items-center gap-3">
            <div className="h-12 w-12 rounded-lg badge-police flex items-center justify-center">
              <Shield className="h-6 w-6" />
            </div>
            <div>
              <p className="font-semibold">Police</p>
              <p className="text-sm text-muted-foreground">Crime & Security</p>
            </div>
          </div>

          <div className="glass rounded-xl p-4 flex items-center gap-3">
            <div className="h-12 w-12 rounded-lg badge-ambulance flex items-center justify-center">
              <Heart className="h-6 w-6" />
            </div>
            <div>
              <p className="font-semibold">Ambulance</p>
              <p className="text-sm text-muted-foreground">Medical Emergency</p>
            </div>
          </div>

          <div className="glass rounded-xl p-4 flex items-center gap-3">
            <div className="h-12 w-12 rounded-lg badge-fire flex items-center justify-center">
              <Flame className="h-6 w-6" />
            </div>
            <div>
              <p className="font-semibold">Fire Station</p>
              <p className="text-sm text-muted-foreground">Fire & Rescue</p>
            </div>
          </div>
        </div>

        {/* Main Form Card */}
        <div className="max-w-2xl mx-auto">
          <div className="glass rounded-2xl p-6 md:p-8 shadow-card">
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border">
              <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Report Emergency</h3>
                <p className="text-sm text-muted-foreground">
                  Provide as much detail as possible
                </p>
              </div>
            </div>

            <EmergencyForm />
          </div>
        </div>

        {/* Features */}
        <div className="max-w-3xl mx-auto mt-16 grid sm:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
              <Zap className="h-6 w-6 text-primary" />
            </div>
            <h4 className="font-semibold mb-1">AI Classification</h4>
            <p className="text-sm text-muted-foreground">
              Automatically identifies the type of emergency
            </p>
          </div>

          <div className="text-center">
            <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
              <Clock className="h-6 w-6 text-primary" />
            </div>
            <h4 className="font-semibold mb-1">Real-time Tracking</h4>
            <p className="text-sm text-muted-foreground">
              Track response team status live
            </p>
          </div>

          <div className="text-center">
            <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
              <MapPin className="h-6 w-6 text-primary" />
            </div>
            <h4 className="font-semibold mb-1">Location Support</h4>
            <p className="text-sm text-muted-foreground">
              Share your location for faster response
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 mt-16 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            RespondAI — Built for Vibe-a-Thon 2026 • AI-Powered Emergency Response System
          </p>
        </div>
      </footer>
    </div>
  );
}
