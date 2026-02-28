import { motion, useMotionValue, useTransform } from "motion/react";
import { useRef } from "react";

const pillars = [
  {
    num: "01",
    title: "Innovative Ideas",
    description:
      "Groundbreaking concepts that challenge conventional thinking and push the boundaries of what's possible.",
    glyph: "✦",
  },
  {
    num: "02",
    title: "Diverse Voices",
    description:
      "Perspectives from leaders across technology, arts, and science — each with a story worth sharing.",
    glyph: "◈",
  },
  {
    num: "03",
    title: "Future Forward",
    description:
      "Solutions that are actively shaping the world of tomorrow, today.",
    glyph: "⬡",
  },
  {
    num: "04",
    title: "Global Impact",
    description:
      "A community passionate about driving meaningful, lasting, positive change.",
    glyph: "◎",
  },
];

/* Tilt-on-hover card */
function TiltCard({ item, index }: { item: (typeof pillars)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-60, 60], [6, -6]);
  const rotateY = useTransform(x, [-60, 60], [-6, 6]);

  function onMouseMove(e: React.MouseEvent) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }
  function onMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.09 }}
      className="group relative rounded-2xl overflow-hidden cursor-default"
    >
      {/* Card base */}
      <div className="relative h-full p-7 sm:p-8 flex flex-col gap-4 bg-[#111111] border border-white/[0.07] rounded-2xl transition-colors duration-300 group-hover:border-[#FF2B06]/30">

        {/* Radial glow on hover */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: "radial-gradient(circle at 50% 0%, rgba(255,43,6,0.10) 0%, transparent 70%)" }}
        />

        {/* Top row: number + glyph */}
        <div className="flex items-center justify-between">
          <span className="font-mono text-[0.6rem] tracking-[0.2em] text-[#FF2B06]/50">{item.num}</span>
          <span
            aria-hidden="true"
            className="text-xl text-white/8 group-hover:text-[#FF2B06]/20 transition-colors duration-500 select-none"
          >
            {item.glyph}
          </span>
        </div>

        {/* Red stripe — animates width on view */}
        <div className="relative h-px w-full bg-white/[0.06] overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 bg-[#FF2B06]"
            initial={{ width: "0%" }}
            whileInView={{ width: "30%" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        {/* Text */}
        <h3 className="text-base sm:text-lg text-white font-semibold leading-snug mt-1">
          {item.title}
        </h3>
        <p className="text-xs sm:text-sm text-white/38 leading-relaxed flex-1">
          {item.description}
        </p>

        {/* Bottom corner accent */}
        <div
          className="absolute bottom-0 right-0 w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: "radial-gradient(circle at 100% 100%, rgba(255,43,6,0.18) 0%, transparent 70%)" }}
        />
      </div>
    </motion.div>
  );
}

export function About() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-[#0a0a0a] overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#FF2B06]/3 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* ── Section header ── */}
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
              <span className="text-white/40 font-light italic">of Choice</span>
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
              TEDxFISAT is an independently organized TEDx event that connects
              thinkers, innovators, artists, and changemakers — a platform where
              ideas extend beyond the stage and spark conversations that reshape
              individuals and communities.
            </p>
          </motion.div>
        </div>

        {/* ── TED / TEDxFISAT info blocks ── */}
        <div className="grid lg:grid-cols-2 gap-4 mb-20 sm:mb-24">
          {[
            {
              eyebrow: "The Global Stage",
              headline: "Ideas worth\nspreading.",
              body: "TEDx is a global initiative created in the spirit of TED's mission. Independently organized, these events bring communities together through powerful talks and shared experiences that ignite learning, dialogue, and innovation.",
              tag: "TEDx",
            },
            {
              eyebrow: "Our Home",
              headline: "Where ideas\nmeet action.",
              body: "Hosted at the Federal Institute of Science and Technology, TEDxFISAT has grown into a trusted stage for voices that shift perspectives — in technology, culture, and the human experience.",
              tag: "FISAT",
            },
          ].map((block, i) => (
            <motion.div
              key={block.tag}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group relative rounded-2xl overflow-hidden bg-[#0f0f0f] border border-white/[0.06] p-8 sm:p-10 hover:border-white/[0.10] transition-colors duration-300"
            >
              {/* Large ghost tag — top right */}
              <span
                aria-hidden="true"
                className="absolute top-4 right-6 font-black text-[4.5rem] sm:text-[6rem] leading-none text-white/[0.03] select-none pointer-events-none tracking-tighter"
              >
                {block.tag}
              </span>

              {/* Content */}
              <div className="relative flex flex-col gap-4">
                <span className="text-[0.65rem] tracking-[0.2em] uppercase text-[#FF2B06]">
                  {block.eyebrow}
                </span>

                <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight whitespace-pre-line">
                  {block.headline}
                </h3>

                {/* Animated red rule */}
                <div className="relative h-px w-full bg-white/[0.06] overflow-hidden my-1">
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-[#FF2B06]"
                    initial={{ width: "0%" }}
                    whileInView={{ width: "40%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.4 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>

                <p className="text-sm sm:text-base text-white/45 leading-relaxed">
                  {block.body}
                </p>
              </div>

              {/* Corner glow */}
              <div
                className="absolute bottom-0 left-0 w-32 h-32 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: "radial-gradient(circle at 0% 100%, rgba(255,43,6,0.08) 0%, transparent 70%)" }}
              />
            </motion.div>
          ))}
        </div>

        {/* ── Pillars — 3D tilt cards ── */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          style={{ perspective: "1000px" }}
        >
          {pillars.map((item, i) => (
            <TiltCard key={item.title} item={item} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}