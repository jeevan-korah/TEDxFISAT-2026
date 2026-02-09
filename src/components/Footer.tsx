import { Instagram, Twitter, Linkedin, Youtube, Mail } from "lucide-react";
import logo from "../../public/logo-white.png";

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#0a0a0a] via-black to-[#0f0f0f] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="text-3xl mb-4 font-bold">
              <img src={logo} alt="TEDx College Logo" className="h-10 w-auto" />
            </div>
            <p className="text-white/60 mb-4 max-w-md font-light">
              An independently organized TED event bringing together innovators,
              thinkers, and dreamers to share ideas worth spreading.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#FF2B06] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#FF2B06] transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#FF2B06] transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#FF2B06] transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-bold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#about"
                  className="text-white/60 hover:text-white transition-colors font-light"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#speakers"
                  className="text-white/60 hover:text-white transition-colors font-light"
                >
                  Speakers
                </a>
              </li>
              <li>
                <a
                  href="#schedule"
                  className="text-white/60 hover:text-white transition-colors font-light"
                >
                  Schedule
                </a>
              </li>
              <li>
                <a
                  href="#venue"
                  className="text-white/60 hover:text-white transition-colors font-light"
                >
                  Venue
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-bold">Contact</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-white/60 font-light">
                <Mail className="w-4 h-4" />
                <a
                  href="mailto:info@tedxfisat.com"
                  className="hover:text-white transition-colors"
                >
                  info@tedxfisat.com
                </a>
              </li>
              <li className="text-white/60 font-light">
                FISAT Campus
                <br />
                Angamaly, Kerala
                <br />
                683577
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm font-light">
              © 2026 TEDxFISAT. This independent TEDx event is operated under
              license from TED.
            </p>
            <div className="flex gap-6 text-sm">
              <a
                href="#"
                className="text-white/60 hover:text-white transition-colors font-light"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-white/60 hover:text-white transition-colors font-light"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
