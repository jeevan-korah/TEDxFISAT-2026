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
        {/* Section intro — left-aligned, not centered */}
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 mb-20 sm:mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-xs tracking-[0.15em] uppercase text-[#FF2B06] mb-4 block">
              About TEDxFISAT
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white font-bold leading-tight">
              The Paradox
              <br />
              <span className="text-white/40 font-light italic">
                of Choices
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-end"
          >
            <p className="text-base sm:text-lg text-white/50 leading-relaxed max-w-xl">
              TEDxFISAT is an independently organized TED event bringing
              together thinkers, innovators, and dreamers. Our theme explores
              how we can transcend limitations and create meaningful impact — in
              technology, culture, and the human experience.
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
              <p className="text-xs sm:text-sm text-white/40 leading-relaxed">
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
              <span className="text-xs sm:text-sm text-white/40 mt-1">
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
