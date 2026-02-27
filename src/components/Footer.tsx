import {
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  Mail,
  Phone,
} from "lucide-react";
import logo from "../../public/logo-white.png";

const socials = [
  {
    icon: Instagram,
    href: "https://www.instagram.com/tedxfisat26",
    label: "Instagram",
  },
  // { icon: Twitter, href: "#", label: "Twitter" },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/company/tedxfisat/",
    label: "LinkedIn",
  },
  // { icon: Youtube, href: "#", label: "YouTube" },
];

const links = [
  { label: "About", href: "#about" },
  { label: "Speakers", href: "#speakers" },
  { label: "Venue", href: "#venue" },
  { label: "Gallery", href: "#gallery" },
];

export function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Main footer */}
        <div className="py-12 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <img src={logo} alt="TEDxFISAT" className="h-8 w-auto mb-4" />
            <p className="text-sm text-white/35 leading-relaxed max-w-xs">
              An independently organized TED event at FISAT, bringing together
              innovators and dreamers to share ideas worth spreading.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs uppercase tracking-wider text-white/50 mb-4">
              Navigate
            </h4>
            <ul className="space-y-2.5">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-white/40 hover:text-white transition-colors duration-200"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-wider text-white/50 mb-4">
              Contact
            </h4>
            <a
              href="mailto:tedxfisat25@gmail.com"
              className="flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors duration-200 mb-3"
            >
              <Mail className="w-3.5 h-3.5" />
              tedxfisat25@gmail.com
            </a>
            <a
              href="tel: +91 9495120864"
              className="flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors duration-200 mb-3"
            >
              <Phone className="w-3.5 h-3.5" />
              +91 9495120864
            </a>
            <p className="text-sm text-white/30 leading-relaxed">
              FISAT Campus, Angamaly
              <br />
              Kerala 683577
            </p>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-xs uppercase tracking-wider text-white/50 mb-4">
              Follow Us
            </h4>
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-10 h-10 bg-white/[0.04] rounded-lg flex items-center justify-center hover:bg-[#FF2B06] transition-colors duration-200"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.05] py-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-white/25">
            © 2026 TEDxFISAT. Operated under license from TED.
          </p>
          <div className="flex gap-5 text-xs">
            <a
              href="#"
              className="text-white/25 hover:text-white/50 transition-colors duration-200"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-white/25 hover:text-white/50 transition-colors duration-200"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
