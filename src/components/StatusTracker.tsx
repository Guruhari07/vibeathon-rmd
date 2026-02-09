import { cn } from "@/lib/utils";
import type { EmergencyStatus } from "@/types/emergency";
import { STATUS_LABELS, STATUS_ORDER } from "@/types/emergency";
import { Check, Clock, Truck, MapPin, Zap, CheckCircle2 } from "lucide-react";

interface StatusTrackerProps {
  currentStatus: EmergencyStatus;
  className?: string;
}

const statusIcons: Record<EmergencyStatus, typeof Check> = {
  received: Clock,
  preparing: Zap,
  dispatched: Truck,
  onway: MapPin,
  action: Zap,
  resolved: CheckCircle2,
};

const statusColors: Record<EmergencyStatus, string> = {
  received: "bg-status-received",
  preparing: "bg-status-preparing",
  dispatched: "bg-status-dispatched",
  onway: "bg-status-onway",
  action: "bg-status-action",
  resolved: "bg-status-resolved",
};

export function StatusTracker({ currentStatus, className }: StatusTrackerProps) {
  const currentIndex = STATUS_ORDER.indexOf(currentStatus);

  return (
    <div className={cn("w-full", className)}>
      <div className="relative">
        {/* Progress line */}
        <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-border" />
        
        {/* Active progress line */}
        <div 
          className="absolute left-5 top-0 w-0.5 bg-primary transition-all duration-500"
          style={{ height: `${((currentIndex + 1) / STATUS_ORDER.length) * 100}%` }}
        />

        {/* Status items */}
        <div className="space-y-6">
          {STATUS_ORDER.map((status, index) => {
            const Icon = statusIcons[status];
            const isCompleted = index < currentIndex;
            const isCurrent = index === currentIndex;
            const isPending = index > currentIndex;

            return (
              <div key={status} className="relative flex items-center gap-4">
                {/* Status dot/icon */}
                <div
                  className={cn(
                    "relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300",
                    isCompleted && cn(statusColors[status], "border-transparent"),
                    isCurrent && cn(statusColors[status], "border-transparent", "status-pulse"),
                    isPending && "bg-muted border-border"
                  )}
                >
                  {isCompleted ? (
                    <Check className="h-5 w-5 text-white" />
                  ) : (
                    <Icon className={cn(
                      "h-5 w-5",
                      isCurrent ? "text-white" : "text-muted-foreground"
                    )} />
                  )}
                </div>

                {/* Status text */}
                <div className="flex-1">
                  <p
                    className={cn(
                      "font-medium transition-colors",
                      isCompleted && "text-muted-foreground",
                      isCurrent && "text-foreground",
                      isPending && "text-muted-foreground/50"
                    )}
                  >
                    {STATUS_LABELS[status]}
                  </p>
                  {isCurrent && (
                    <p className="text-sm text-muted-foreground animate-fade-in">
                      In progress...
                    </p>
                  )}
                </div>

                {/* Checkmark for completed */}
                {isCompleted && (
                  <CheckCircle2 className="h-5 w-5 text-severity-low animate-fade-in" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
