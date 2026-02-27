import { motion } from "motion/react";
import { Lightbulb, Users, Rocket, Globe } from "lucide-react";

const pillars = [
  {
    icon: Lightbulb,
    title: "Innovative Ideas",
    description:
      "Groundbreaking concepts that challenge conventional thinking.",
  },
  {
    icon: Users,
    title: "Diverse Voices",
    description:
      "Perspectives from leaders across technology, arts, and science.",
  },
  {
    icon: Rocket,
    title: "Future Forward",
    description: "Solutions that are actively shaping the world of tomorrow.",
  },
  {
    icon: Globe,
    title: "Global Impact",
    description: "A community passionate about driving positive change.",
  },
];

const stats = [
  { value: "500+", label: "Expected Attendees" },
  { value: "12+", label: "Speakers" },
  { value: "8hrs", label: "Of Ideas & Networking" },
];

export function About() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-[#0a0a0a] overflow-hidden"
    >
      {/* Subtle side accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-linear-to-l from-[#FF2B06]/3 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section intro — centered */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 sm:mb-20"
        >
          <span className="text-xs tracking-[0.15em] uppercase text-[#FF2B06] mb-4 block">
            Ideas Worth Spreading
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white font-bold leading-tight">
            The Paradox
            <br />
            <span className="text-white/60 font-light italic">of Choice</span>
          </h2>
          <p className="text-sm sm:text-base text-white/70 leading-relaxed mt-5 max-w-2xl mx-auto">
            TEDxFISAT 2026 brings together inspiring ideas, diverse
            perspectives, and meaningful conversations that encourage
            individuals to think differently and act with purpose.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 mt-5 text-xs sm:text-sm text-white/60">
            <span>
              <span className="text-[#FF2B06] font-medium">Date:</span>{" "}
              March 18, 2026
            </span>
            <span>
              <span className="text-[#FF2B06] font-medium">Venue:</span>{" "}
              Federal Institute of Science and Technology (FISAT)
            </span>
          </div>
        </motion.div>

        {/* About TEDx & TEDxFISAT — centered two-column */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 mb-20 sm:mb-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="text-sm sm:text-base text-[#FF2B06] font-medium mb-3 uppercase tracking-wide">
              About TEDx
            </h3>
            <p className="text-base sm:text-lg text-white/70 leading-relaxed max-w-xl mx-auto">
              TEDx is a global initiative created in the spirit of TED's
              mission — Ideas Worth Spreading. TEDx events are independently
              organized programs designed to bring communities together through
              powerful talks and shared experiences that inspire learning,
              dialogue, and innovation.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="text-sm sm:text-base text-[#FF2B06] font-medium mb-3 uppercase tracking-wide">
              About TEDxFISAT
            </h3>
            <p className="text-base sm:text-lg text-white/70 leading-relaxed max-w-xl mx-auto">
              TEDxFISAT is an independently organized TEDx event hosted at the
              Federal Institute of Science and Technology. The platform
              connects thinkers, innovators, artists, and change makers who
              share ideas capable of inspiring curiosity and positive change.
              Over the years, TEDxFISAT has evolved into a space where ideas
              extend beyond the stage, encouraging conversations that
              influence individuals and communities alike.
            </p>
          </motion.div>
        </div>

        {/* Pillars — 2x2 grid on mobile, 4-col on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-20 sm:mb-24">
          {pillars.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group p-5 sm:p-6 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-white/[0.08] hover:bg-white/[0.04] transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-lg bg-[#FF2B06]/10 flex items-center justify-center mb-4 group-hover:bg-[#FF2B06]/20 transition-colors duration-300">
                <item.icon className="w-5 h-5 text-[#FF2B06]" />
              </div>
              <h3 className="text-sm sm:text-base text-white font-medium mb-1.5">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-around gap-8 sm:gap-4 py-10 sm:py-12 rounded-2xl bg-white/[0.02] border border-white/[0.05]"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="text-center flex flex-col items-center"
            >
              <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FF2B06] tabular-nums">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-white/60 mt-1">
                {stat.label}
              </span>
              {i < stats.length - 1 && (
                <div className="sm:hidden w-12 h-px bg-white/10 mt-6" />
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
