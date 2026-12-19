import { Link } from "react-router-dom";
import { Heart, Mail, Phone, MapPin } from "lucide-react";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_E164,
  buildMailtoHref,
} from "@/lib/contact";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "Our Journey", path: "/about" },
  { name: "Our Work", path: "/our-work" },
  { name: "School", path: "/school" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-ngo section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/images/logo-transparent.png"
                alt="Satya Shikha logo"
                width={44}
                height={44}
                className="w-11 h-11 object-contain flex-shrink-0"
              />
              <div>
                <h3 className="font-display text-xl font-semibold">Satya Shikha</h3>
                <p className="text-sm opacity-80">Learning, Dignity and Hope</p>
              </div>
            </div>
            <p className="opacity-80 leading-relaxed max-w-md">
              A grassroots education initiative nurturing joyful learning and community values 
              in Dahya village, Boudh district, Odisha since 2001. Every child deserves 
              access to holistic, value-based education.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="opacity-80 hover:opacity-100 transition-opacity hover:underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 opacity-80 flex-shrink-0 mt-0.5" />
                <span className="opacity-80">
                  Dahya Village, Boudh District,<br />
                  Odisha, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 opacity-80" />
                <a href={`tel:${CONTACT_PHONE_E164}`} className="opacity-80 hover:opacity-100 transition-opacity">
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 opacity-80" />
                <a
                  href={buildMailtoHref(
                    "Website Enquiry – Satya Shikha",
                    "Hello Satya Shikha,\r\n\r\nI would like to connect with your organisation."
                  )}
                  className="opacity-80 hover:opacity-100 transition-opacity"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm opacity-80">
            <p>© {new Date().getFullYear()} Satya Shikha. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-accent fill-accent" /> for the children of Dahya
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
