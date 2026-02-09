import { Shield, Heart, Flame, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { EmergencyCategory } from "@/types/emergency";

interface CategoryBadgeProps {
  category: EmergencyCategory;
  size?: "sm" | "md" | "lg";
}

const categoryConfig: Record<EmergencyCategory, { icon: LucideIcon; label: string; className: string }> = {
  police: {
    icon: Shield,
    label: "Police",
    className: "badge-police",
  },
  ambulance: {
    icon: Heart,
    label: "Ambulance",
    className: "badge-ambulance",
  },
  fire: {
    icon: Flame,
    label: "Fire Station",
    className: "badge-fire",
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
  lg: 16,
};

export function CategoryBadge({ category, size = "md" }: CategoryBadgeProps) {
  const config = categoryConfig[category];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded-full",
        config.className,
        sizeClasses[size]
      )}
    >
      <Icon size={iconSizes[size]} />
      {config.label}
    </span>
  );
}
