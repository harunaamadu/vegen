import { LucideIcon } from "lucide-react";

export interface SocialLink {
  id: string;
  href: string;
  icon: React.ElementType;
  name: string;
  color?: string;
  hoverColor?: string;
  ariaLabel: string;
  platform: 'facebook' | 'instagram' | 'twitter' | 'youtube' | 'linkedin';
}

// Shop Links Interface and Array
export interface ShopLink {
  href: string;
  label: string;
}

// Company Links Interface and Array
export interface CompanyLink {
  href: string;
  label: string;
}


// Contact Info Interface and Array
export interface ContactInfo {
  icon: LucideIcon;
  text: string;
  href?: string; // Optional for clickable contact items
}

// Complete Footer Interface
export interface FooterSection {
  id: string;
  title: string;
  type: 'links' | 'contact';
  links?: ShopLink[] | CompanyLink[];
  contactInfo?: ContactInfo[];
}

// Legal/Policy Links Interface and Array
export interface LegalLink {
  href: string;
  label: string;
}