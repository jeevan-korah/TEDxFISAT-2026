import { motion, useScroll, useTransform } from "motion/react";
import { Calendar, MapPin, ArrowDown } from "lucide-react";
import { useRef } from "react";
import logo from "../../public/logo-white.png";
import ButtonWithIconDemo from "./ui/ButtonWithIcon";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, -60]);

  return (
    // <section
    //   ref={ref}
    //   className="relative min-h-svh flex items-center justify-center overflow-hidden bg-black"
    // >
    <section
      ref={ref}
      className="bg-cover bg-center relative min-h-svh flex items-center justify-center overflow-hidden bg-black"
      style={{ backgroundImage: "url('/tedxbg.webp')" }}
    >
      {/* Layered background — subtle, not screaming */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 bg-linear-to-b from-black/70 via-[#0a0a0a] to-black/50"
        // className="absolute inset-0 "
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,43,6,0.08)_0%,transparent_70%)]" />

      {/* Grain texture – adds a photographic feel */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none hidden md:block"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      <motion.div
        style={{ opacity: textOpacity, y: textY }}
        className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center"
      >
        {/* Logo */}
        <motion.img
          src={logo}
          alt="TEDxFISAT"
          className="h-12 sm:h-16 md:h-20 w-auto mx-auto mb-6"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.p
          className="text-sm sm:text-base tracking-[0.2em] uppercase text-white/40 mb-8 sm:mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Ideas Worth Spreading
        </motion.p>

        {/* Main headline */}
        <motion.h1
          className="text-[clamp(2rem,7vw,5rem)] leading-[1.05] tracking-tight text-white mb-6"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="font-bold">Paradox</span>{" "}
          <span className="font-light">of</span>{" "}
          <span className="font-light italic text-white/80">Choices</span>
        </motion.h1>

        <motion.p
          className="text-base sm:text-lg text-white/50 max-w-xl mx-auto leading-relaxed mb-10 sm:mb-12"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          An extraordinary day of inspiration and innovation — challenging
          everything you thought you knew.
        </motion.p>

        {/* Event meta */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-white/60 mb-10 sm:mb-14"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.55 }}
        >
          <span className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#ed0028]" />
            March 15, 2026
          </span>
          <span className="hidden sm:inline text-white/20">|</span>
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#ed0028]" />
            FISAT Auditorium, Angamaly
          </span>
        </motion.div>

        {/* CTA */}
        {/* <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <a
            href="#register"
            className="inline-block px-8 py-3.5 bg-[#FF2B06] text-white text-sm sm:text-base font-medium rounded-lg hover:bg-[#e02505] active:scale-[0.97] transition-all duration-200"
          >
            Register Now
          </a>
        </motion.div> */}
        <ButtonWithIconDemo />
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-5 h-5 text-white/25" />
        </motion.div>
      </motion.div>
    </section>
  );
}
