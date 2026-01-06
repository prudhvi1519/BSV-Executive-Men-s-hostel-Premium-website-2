import { LucideIcon } from "lucide-react";

export interface AmenityCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  className?: string;
  delay?: number;
}

export interface PricingCardProps {
  sharing: number;
  price: number;
  badge?: string;
  features: string[];
  recommended?: boolean;
}
