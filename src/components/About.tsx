import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const pillars = [
  {
    title: "Innovative Ideas",
    description:
      "Groundbreaking concepts that challenge conventional thinking.",
  },
  {
    title: "Diverse Voices",
    description:
      "Perspectives from leaders across technology, arts, and science.",
  },
  {
    title: "Future Forward",
    description: "Solutions that are actively shaping the world of tomorrow.",
  },
  {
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
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.5], ["0%", "100%"]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-28 sm:py-40 bg-[#0a0a0a] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Hero intro */}
        <div className="mb-28 sm:mb-36 text-center max-w-4xl mx-auto">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-[11px] tracking-[0.25em] uppercase text-[#FF2B06]/70 mb-6 block"
          >
            About the event
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2rem,5vw,3.5rem)] text-white font-bold leading-[1.15] mx-auto"
          >
            The Paradox{" "}
            <span className="text-white/25 font-light italic">of Choice</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg text-white/40 leading-[1.9] mx-auto mt-8 font-light"
          >
            TEDxFISAT 2026 brings together inspiring ideas, diverse perspectives, and meaningful
            conversations that encourage individuals to think differently and act with purpose.
          </motion.p>
        </div>

        {/* TEDx + TEDxFISAT — asymmetric editorial layout */}
        <div className="relative mb-28 sm:mb-36">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 max-w-4xl mx-auto text-center items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col p-6 sm:p-8 bg-white/[0.01] rounded-xl min-h-[200px]"
            >
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#FF2B06]/60 mb-4 block">
                TEDx
              </span>
              <p className="text-[15px] sm:text-base text-white/65 leading-[1.9] font-light">
                A global initiative created in the spirit of TED's mission —{" "}
                <span className="text-white/80">Ideas Worth Spreading</span>.
                Independently organized programs designed to bring
                communities together through powerful talks and shared experiences that inspire
                learning, dialogue, and innovation.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col p-6 sm:p-8 bg-white/[0.01] rounded-xl min-h-[200px]"
            >
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#FF2B06]/60 mb-4 block">
                TEDxFISAT
              </span>
              <p className="text-[15px] sm:text-base text-white/65 leading-[1.9] font-light">
                An independently organized TEDx event hosted at the{" "}
                <span className="text-white/80">Federal Institute of Science and Technology</span>.
                Connecting thinkers, innovators, artists, and
                change makers who share ideas capable of inspiring curiosity and positive change.
                A space where ideas extend beyond the stage, encouraging conversations that
                influence individuals and communities alike.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Pillars — inline flowing list */}
        <div className="mb-28 sm:mb-36 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-px w-full bg-gradient-to-r from-white/[0.08] via-white/[0.04] to-transparent mb-12 sm:mb-16"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 sm:gap-y-0 gap-x-0">
            {pillars.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative"
              >
                {/* Top accent line per item */}
                <div className="hidden sm:block h-px w-full mb-8 flex justify-center">
                  <div
                    className="h-full bg-[#FF2B06]/30 mx-auto"
                    style={{ width: "40px" }}
                  />
                </div>

                <div className="sm:px-4">
                  <h3 className="text-sm sm:text-base lg:text-lg text-white font-medium tracking-wide mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-[13px] sm:text-sm text-white/60 leading-[1.7] font-light">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats — large type, left-aligned */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="h-px w-full bg-gradient-to-r from-white/[0.08] via-white/[0.04] to-transparent mb-12 sm:mb-16"
        />

        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-center gap-10 sm:gap-12 text-center max-w-4xl mx-auto">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1"
            >
              <span className="text-4xl sm:text-5xl lg:text-7xl font-extralight text-white/90 tabular-nums tracking-tighter block">
                {stat.value.includes('+') ? (
                  <>
                    {stat.value.replace('+', '')}
                    <span className="text-[#FF2B06]">+</span>
                  </>
                ) : stat.value.includes('hrs') ? (
                  <>
                    {stat.value.replace('hrs', '')}
                    <span className="text-[#FF2B06]">hrs</span>
                  </>
                ) : (
                  stat.value
                )}
              </span>
              <span className="text-[11px] sm:text-xs tracking-[0.2em] uppercase text-white/20 mt-2 block">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
