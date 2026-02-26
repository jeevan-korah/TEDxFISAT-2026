import { useState, useEffect, useCallback } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const navLinks = [
  { label: "About", href: "about" },
  { label: "Speakers", href: "speakers" },
  { label: "Venue", href: "venue" },
  { label: "Gallery", href: "gallery" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const scrollTo = useCallback((id: string) => {
    setIsMobileMenuOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }, []);

  return (
    <>
      {/*
        opacity and transform are set to hidden by GSAP in Hero.tsx on mount.
        GSAP reveals this header as the user scrolls through the hero intro.
        No initial CSS hiding needed here — GSAP owns that state.
      */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          isScrolled
            ? "bg-white/[0.02] backdrop-blur-xl shadow-[0_1px_0_rgba(255,255,255,0.08),0_8px_32px_rgba(0,0,0,0.4)]"
            : "bg-transparent"
        }`}
        style={{
          backdropFilter: isScrolled ? "blur(20px) saturate(180%)" : "none",
          WebkitBackdropFilter: isScrolled
            ? "blur(20px) saturate(180%)"
            : "none",
        }}
      >
        {/* Top border gradient */}
        {isScrolled && (
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        )}

        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Header's own logo — always present, separate from the hero splash logo */}
            <a href="#" className="relative z-50 shrink-0">
              <img
                src="/logo-white.png"
                alt="TEDxFISAT"
                className="h-8 sm:h-10 w-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
              />
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="relative px-4 py-2 text-sm text-white/80 hover:text-white transition-all duration-200 rounded-lg overflow-hidden group cursor-pointer"
                >
                  {/* Glassmorphic hover effect */}
                  <span className="absolute inset-0 bg-white/0 group-hover:bg-white/[0.08] backdrop-blur-sm transition-all duration-200 rounded-lg" />
                  <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]" />
                  <span className="relative z-10">{link.label}</span>
                </button>
              ))}
              <button
                onClick={() => scrollTo("cta")}
                className="relative ml-3 px-5 py-2 text-sm text-white rounded-lg font-medium overflow-hidden group cursor-pointer"
              >
                {/* Glassmorphic button background */}
                <span className="absolute inset-0 bg-gradient-to-br from-[#ed0028] to-[#c00020] group-hover:from-[#e02505] group-hover:to-[#b00018] transition-all duration-200" />
                <span className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
                <span className="absolute inset-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),inset_0_-1px_0_rgba(0,0,0,0.2)]" />
                <span className="relative z-10 drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
                  Get Tickets
                </span>
              </button>
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden relative z-50 p-2 -mr-2 text-white rounded-lg transition-all duration-200 hover:bg-white/10 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isMobileMenuOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <X size={22} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Menu size={22} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {/* Glassmorphic backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-2xl"
              style={{
                backdropFilter: "blur(24px) saturate(180%)",
                WebkitBackdropFilter: "blur(24px) saturate(180%)",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            />

            {/* Subtle gradient overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-white/[0.02]" />

            {/* Glass panel effect */}
            <motion.div
              className="absolute inset-x-4 top-20 bottom-20 bg-white/[0.02] rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.1)] border border-white/10"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            />

            <nav className="relative flex flex-col items-center justify-center h-full gap-2 px-8">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{
                    delay: i * 0.05,
                    duration: 0.25,
                    ease: [0.22, 1, 0.36, 1], // Custom easing for smooth motion
                  }}
                  style={{ willChange: "transform, opacity" }} // Hint browser for GPU acceleration
                  className="relative text-2xl text-white/90 hover:text-white py-3 px-6 transition-all duration-200 rounded-xl overflow-hidden group w-full max-w-xs text-center "
                >
                  {/* Glassmorphic hover effect */}
                  <span className="absolute inset-0 bg-white/0 group-hover:bg-white/[0.08] backdrop-blur-sm transition-all duration-200" />
                  <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] rounded-xl" />
                  <span className="relative z-10 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
                    {link.label}
                  </span>
                </motion.button>
              ))}
              <motion.button
                onClick={() => scrollTo("cta")}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{
                  delay: navLinks.length * 0.05,
                  duration: 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ willChange: "transform, opacity" }}
                className="relative mt-4 px-8 py-3 text-white rounded-xl text-lg font-medium transition-all duration-200 overflow-hidden group w-full max-w-xs"
              >
                {/* Glassmorphic button background */}
                <span className="absolute inset-0 bg-gradient-to-br from-[#ed0028] to-[#c00020] group-hover:from-[#e02505] group-hover:to-[#b00018] transition-all duration-200" />
                <span className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
                <span className="absolute inset-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),inset_0_-1px_0_rgba(0,0,0,0.2)]" />
                <span className="relative z-10 drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
                  Get Tickets
                </span>
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
