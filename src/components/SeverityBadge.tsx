import { cn } from "@/lib/utils";
import type { SeverityLevel } from "@/types/emergency";
import { AlertTriangle, AlertCircle, AlertOctagon, Skull } from "lucide-react";

interface SeverityBadgeProps {
  severity: SeverityLevel;
  showLabel?: boolean;
  size?: "sm" | "md" | "lg";
}

const severityConfig: Record<SeverityLevel, { 
  label: string; 
  className: string;
  bgClassName: string;
  icon: typeof AlertTriangle;
}> = {
  low: {
    label: "Low",
    className: "severity-low",
    bgClassName: "bg-severity-low/20 border-severity-low/30",
    icon: AlertCircle,
  },
  medium: {
    label: "Medium",
    className: "severity-medium",
    bgClassName: "bg-severity-medium/20 border-severity-medium/30",
    icon: AlertTriangle,
  },
  high: {
    label: "High",
    className: "severity-high",
    bgClassName: "bg-severity-high/20 border-severity-high/30",
    icon: AlertOctagon,
  },
  critical: {
    label: "Critical",
    className: "severity-critical",
    bgClassName: "bg-severity-critical/20 border-severity-critical/30",
    icon: Skull,
  },
};

const sizeClasses = {
  sm: "px-2 py-0.5 text-xs gap-1",
  md: "px-3 py-1 text-sm gap-1.5",
  lg: "px-4 py-1.5 text-base gap-2",
};

const iconSizes = {
  sm: 12,
  md: 14,
  lg: 18,
};

export function SeverityBadge({ severity, showLabel = true, size = "md" }: SeverityBadgeProps) {
  const config = severityConfig[severity];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center font-semibold rounded-full border",
        config.className,
        config.bgClassName,
        sizeClasses[size],
        severity === "critical" && "glow-pulse"
      )}
    >
      <Icon size={iconSizes[size]} />
      {showLabel && config.label}
    </span>
  );
}
