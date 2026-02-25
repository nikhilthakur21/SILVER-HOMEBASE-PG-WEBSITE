import Link from "next/link";
import { Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom py-14 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Brand Column */}
        <div>
          <h3 className="text-2xl font-display font-bold text-white ">
            SILVER HOMEBASE <br />
            <span className="text-lg">
            Executive Girls PG
          </span>
          </h3>
          
          <p className="text-sm leading-relaxed text-gray-400 mb-5 mt-4">
            {siteConfig.tagline}. A safe and comfortable home away from home for girls in Pune.
          </p>
          
        </div>

        {/* Quick Links Column */}
        <div>
          <h4 className="text-white font-semibold text-lg mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm hover:text-primary-400 transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Column */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-lg">Contact Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 text-primary-400 shrink-0" />
              <span>{siteConfig.contact.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-primary-400 shrink-0" />
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="hover:text-primary-400 transition-colors"
              >
                {siteConfig.contact.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-primary-400 shrink-0" />
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="hover:text-primary-400 transition-colors"
              >
                {siteConfig.contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 py-5 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} SILVER HOMEBASE Executive Girls PG , Pune. All rights reserved.
      </div>
    </footer>
  );
}