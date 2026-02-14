import { MapPin, Phone, Mail } from "lucide-react";
import {
  CompanyLink,
  ContactInfo,
  FooterSection,
  LegalLink,
  ShopLink,
} from "@/types/footer";

export const shopLinks: ShopLink[] = [
  { href: "/shop", label: "All Products" },
  { href: "/categories/fruits", label: "Fruits" },
  { href: "/categories/vegetables", label: "Vegetables" },
  { href: "/categories/spices", label: "Spices" },
  { href: "/categories/vegan-milk", label: "Vegan Milk" },
];

export const companyLinks: CompanyLink[] = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/faq", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

export const contactInfo: ContactInfo[] = [
  {
    icon: MapPin,
    text: "Accra, Ghana",
  },
  {
    icon: Phone,
    text: "+233 00 000 0000",
    href: "tel:+233000000000",
  },
  {
    icon: Mail,
    text: "support@sprouts.com",
    href: "mailto:support@sprouts.com",
  },
];

export const footerSections: FooterSection[] = [
  {
    id: "shop",
    title: "Shop",
    type: "links",
    links: shopLinks,
  },
  {
    id: "company",
    title: "Company",
    type: "links",
    links: companyLinks,
  },
  {
    id: "contact",
    title: "Contact",
    type: "contact",
    contactInfo: contactInfo,
  },
];

export const legalLinks: LegalLink[] = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/cookies", label: "Cookie Policy" },
  { href: "/returns", label: "Returns Policy" },
  { href: "/shipping", label: "Shipping Information" },
];
