import React from "react";
import Link from "next/link";
import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
  Youtube,
  Linkedin,
} from "lucide-react";
import { VegenLogo } from "@/components/ui/vegen-logo";
import {
  CompanyLink,
  ContactInfo,
  LegalLink,
  ShopLink,
  SocialLink,
} from "@/types/footer";
import { pageLinks } from "@/constants/pageDropDown";
import { companyLinks, contactInfo, legalLinks, shopLinks } from "@/lib/footer";

const socialLinks: SocialLink[] = [
  {
    id: "1",
    href: "https://facebook.com/yourpage",
    icon: Facebook,
    name: "Facebook",
    platform: "facebook",
    color: "#1877F2",
    ariaLabel: "Follow us on Facebook",
  },
  {
    id: "2",
    href: "https://instagram.com/yourprofile",
    icon: Instagram,
    name: "Instagram",
    platform: "instagram",
    color: "#E4405F",
    ariaLabel: "Follow us on Instagram",
  },
  {
    id: "3",
    href: "https://twitter.com/yourprofile",
    icon: Twitter,
    name: "Twitter",
    platform: "twitter",
    color: "#1DA1F2",
    ariaLabel: "Follow us on Twitter",
  },
  {
    id: "4",
    href: "https://youtube.com/@yourchannel",
    icon: Youtube,
    name: "YouTube",
    platform: "youtube",
    color: "#FF0000",
    ariaLabel: "Subscribe to our YouTube channel",
  },
  {
    id: "5",
    href: "https://linkedin.com/company/yourcompany",
    icon: Linkedin,
    name: "LinkedIn",
    platform: "linkedin",
    color: "#0A66C2",
    ariaLabel: "Follow us on LinkedIn",
  },
];

const Footer = () => {
  return (
    <footer className="bg-gray-100 dark:bg-gray-950 border-t max-sm:pb-18">
      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Top Section */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="space-y-4 lg:col-span-3">
            <VegenLogo />

            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Fresh organic groceries delivered straight from trusted farm
              partners to your doorstep.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    className="p-2 rounded-full bg-white dark:bg-gray-900 shadow hover:scale-105 transition group"
                    aria-label={link.ariaLabel}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon
                      className="w-4 h-4 transition-colors"
                      style={{ color: link.color }}
                    />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Shop */}
          <div className="lg:col-span-2">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
              Shop
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              {shopLinks.map((link: ShopLink) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-primary transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              {companyLinks.map((link: CompanyLink) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-primary transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Pages */}
          <div className="lg:col-span-2">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
              Pages
            </h3>

            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              {pageLinks.map((page, index) => (
                <li key={index}>
                  <Link href={page.href} className="hover:text-primary">
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
              Contact
            </h3>

            <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              {contactInfo.map((item: ContactInfo, index: number) => {
                const Icon = item.icon;
                const content = (
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.text}</span>
                  </div>
                );

                return item.href ? (
                  <Link
                    key={index}
                    href={item.href}
                    className="flex items-center gap-2 hover:text-primary transition"
                  >
                    {content}
                  </Link>
                ) : (
                  <div key={index}>{content}</div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500 dark:text-gray-400">
          <p>©{new Date().getFullYear()} Vegen. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {legalLinks.map((link: LegalLink, index: number) => (
              <div key={link.href} className="flex items-center">
                {index < legalLinks.length - 1 && (
                  <span className="mx-2 text-gray-300 dark:text-gray-700 text-xl">
                    •
                  </span>
                )}
                <Link
                  href={link.href}
                  className="hover:text-primary transition text-sm whitespace-nowrap"
                >
                  {link.label}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
