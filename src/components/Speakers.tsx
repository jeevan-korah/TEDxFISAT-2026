import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Linkedin, Twitter } from "lucide-react";
import speakersimg from "../../public/speakers.webp";
const speakers = [
  {
    name: "Dr. Priya Menon",
    title: "AI Ethics Researcher",
    topic: "The Human Side of AI",
    image:
      "https://images.unsplash.com/photo-1749700332031-cf99864959ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHNjaWVudGlzdCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzA2Mjc3Njl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Arjun Krishnan",
    title: "Tech Entrepreneur",
    topic: "Building for Billions",
    image:
      "https://images.unsplash.com/photo-1659353221012-4b03d33347d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYWxlJTIwZW50cmVwcmVuZXVyJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3MDYyNzc3MHww&ixlib=rb-4.1.0&q=80&w=1080",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Maya Sharma",
    title: "Digital Artist",
    topic: "Art in the Metaverse",
    image:
      "https://images.unsplash.com/photo-1676134339009-7665cfe7765e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGluZGlhbiUyMGFydGlzdCUyMGNyZWF0aXZlfGVufDF8fHx8MTc3MDYyNzc3MHww&ixlib=rb-4.1.0&q=80&w=1080",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Raj Patel",
    title: "Climate Scientist",
    topic: "Sustainable Tomorrow",
    image:
      "https://images.unsplash.com/photo-1722600857460-50501b69fd5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0ZWNobm9sb2d5JTIwc3BlYWtlciUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzA2Mjc3Njl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    linkedin: "#",
    twitter: "#",
  },
];

export function Speakers() {
  return (
    <section id="speakers" className="py-24 sm:py-32 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14 sm:mb-20"
        >
          <span className="text-xs tracking-[0.15em] uppercase text-[#FF2B06] mb-3 block">
            Speakers
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white font-bold mb-4">
            Meet The Visionaries
          </h2>
          <p className="text-base sm:text-lg text-white/40 max-w-lg mx-auto">
            World-class minds sharing transformative ideas from diverse fields
          </p>
        </motion.div>

        <div className="w-full max-w-5xl mx-auto">
          <img
            src={speakersimg}
            alt="Speakers"
            className="w-full h-auto object-cover"
          />
        </div>
        {/* Speaker grid — 2-col on mobile, 4-col on desktop */}
        {/* <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {speakers.map((speaker, i) => (
            <motion.div
              key={speaker.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-xl sm:rounded-2xl mb-3 sm:mb-4 aspect-3/4">
                <ImageWithFallback
                  src={speaker.image}
                  alt={speaker.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out will-change-transform group-hover:scale-105"
                /> */}
        {/* Permanent subtle gradient at bottom for readability */}
        {/* <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" /> */}

        {/* Social links on hover */}
        {/* <div className="absolute bottom-3 left-3 right-3 flex gap-2 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out">
                  <a
                    href={speaker.linkedin}
                    className="w-8 h-8 bg-white/15 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-[#FF2B06] transition-colors duration-200"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-white" />
                  </a>
                  <a
                    href={speaker.twitter}
                    className="w-8 h-8 bg-white/15 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-[#FF2B06] transition-colors duration-200"
                  >
                    <Twitter className="w-3.5 h-3.5 text-white" />
                  </a>
                </div>
              </div> */}

        {/* <h3 className="text-sm sm:text-base text-white font-medium leading-tight">
                {speaker.name}
              </h3>
              <p className="text-xs sm:text-sm text-white/40 mt-0.5">
                {speaker.title}
              </p>
              <p className="text-xs sm:text-sm text-[#FF2B06] mt-1 font-medium">
                {speaker.topic}
              </p>
            </motion.div>
          ))}
        </div> */}

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center text-sm text-white/30 mt-12"
        >
          More speakers will be announced soon.
        </motion.p>
      </div>
    </section>
  );
}
