import { motion } from "motion/react";
import { Calendar, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import logo from "../../public/logo-white.png";

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-black via-[#0a0a0a] to-[#1a0505]">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-transparent to-[#FF2B06]/10" />

      {/* Animated circles */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FF2B06]/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#FF2B06]/10 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.3, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6"
          >
            <div className="flex justify-center mb-4">
              <img src={logo} alt="TEDx College Logo" className="h-20 w-auto" />
            </div>
            <div className="text-xl md:text-2xl text-white/60 tracking-wide mb-8 font-light">
              Ideas Worth Spreading
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-5xl text-white mb-6 font-bold">
              Beyond Boundaries
            </h2>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto font-light">
              Join us for an extraordinary day of inspiration, innovation, and
              ideas that challenge the status quo
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col md:flex-row items-center justify-center gap-4 mb-12"
          >
            <div className="flex items-center gap-2 text-white/80 font-light">
              <Calendar className="w-5 h-5 text-[#FF2B06]" />
              <span>March 15, 2026</span>
            </div>
            <div className="hidden md:block text-white/40">•</div>
            <div className="flex items-center gap-2 text-white/80 font-light">
              <MapPin className="w-5 h-5 text-[#FF2B06]" />
              <span>FISAT Auditorium, Angamaly</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              onClick={() => scrollToSection("register")}
              className="bg-[#FF2B06] hover:bg-[#E02505] text-white px-8 py-6 text-lg font-bold"
            >
              Register Now
            </Button>
            {/* <Button
              onClick={() => scrollToSection("speakers")}
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-black px-8 py-6 text-lg font-bold"
            >
              Meet Our Speakers
            </Button> */}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <motion.div
            className="w-1.5 h-1.5 bg-white rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
