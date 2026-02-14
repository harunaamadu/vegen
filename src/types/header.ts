import { LucideIcon } from "lucide-react";

export interface DropDownItem {
  label: string;
  href: string;
}

export interface NavlinkProps {
  id: number;
  label: string;
  href: string;
  dropDown?: DropDownItem[];
}

export interface FloatingItem {
  id: number;
  emoji: string;
  bg: string;
  darkBg: string;
  rotate: string;
}

export interface StatItem {
  id: number;
  value: string;
  label: string;
}

export interface FeatureItem {
  id: number;
  label: string;
  icon: LucideIcon;
}

