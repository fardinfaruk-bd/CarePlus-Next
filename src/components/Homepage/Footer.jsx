import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import {
  CONTACT_INFO,
  FOOTER_PLATFORM_LINKS,
  FOOTER_SUPPORT_LINKS,
  SOCIAL_LINKS,
} from "@/data/careplusData";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-light-inverse-surface text-light-inverse-on-surface py-section"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
          {/* Brand Column */}
          <div className="flex flex-col gap-gutter-md">
            <BrandLogo />
            <p className="font-body text-body-sm text-light-inverse-on-surface/80 max-w-xs">
              Modern doctor appointment booking built for clarity, verified
              care, and peace of mind.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-gutter-sm pt-1">
              {SOCIAL_LINKS.map((social) => {
                const IconComponent = social.icon;
                return (
                  <Link
                    key={social.id}
                    href={social.href}
                    aria-label={social.label}
                    className="w-9 h-9 rounded-full bg-light-inverse-on-surface/10 hover:bg-light-inverse-on-surface/20 flex items-center justify-center transition-colors duration-state-change"
                  >
                    <IconComponent className="w-4 h-4" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Platform Links */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md">Platform</h3>
            <ul className="flex flex-col gap-2">
              {FOOTER_PLATFORM_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-body text-body-sm text-light-inverse-on-surface/80 hover:text-light-inverse-on-surface transition-colors duration-state-change"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md">Patient Support</h3>
            <ul className="flex flex-col gap-2">
              {FOOTER_SUPPORT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-body text-body-sm text-light-inverse-on-surface/80 hover:text-light-inverse-on-surface transition-colors duration-state-change"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md">Contact Us</h3>
            <ul className="flex flex-col gap-2.5">
              {CONTACT_INFO.map((item) => {
                const IconComponent = item.icon;
                return (
                  <li
                    key={item.id}
                    className={`flex gap-2 ${
                      item.alignTop ? "items-start" : "items-center"
                    }`}
                  >
                    <IconComponent
                      className="w-4 h-4 text-light-inverse-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span
                      className={`font-body text-body-sm text-light-inverse-on-surface/80 ${
                        item.isTabular ? "tabular-nums" : ""
                      }`}
                    >
                      {item.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-light-inverse-on-surface/15 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-light-inverse-on-surface/70">
            &copy; 2026 CarePlus Health Inc. All rights reserved.
          </p>
          <p className="font-body text-body-sm text-light-inverse-on-surface/70">
            HIPAA Compliant Booking Platform
          </p>
        </div>
      </div>
    </footer>
  );
}
