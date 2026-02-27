import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import DomeGallery from "./ui/DomeGallery";

const images = [
  {
    src: "https://images.unsplash.com/photo-1536925155833-43e9c2b2f499?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25mZXJlbmNlJTIwYXVkaWVuY2UlMjBlbmdhZ2VkfGVufDF8fHx8MTc3MDYyNzc3MHww&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "Conference audience",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1759477274012-263d469f0e16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhdWRpdG9yaXVtJTIwZXZlbnR8ZW58MXx8fHwxNzcwNjI3NzcwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "Modern auditorium",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1722600857460-50501b69fd5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0ZWNobm9sb2d5JTIwc3BlYWtlciUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzA2Mjc3Njl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "Speaker presenting",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1664273891579-22f28332f3c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwY2FtcHVzJTIwYnVpbGRpbmclMjBtb2Rlcm58ZW58MXx8fHwxNzcwNjI3Nzc1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "Campus view",
    span: "col-span-2 row-span-1",
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 sm:py-32 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-14"
        >
          <div>
            <span className="text-xs tracking-[0.15em] uppercase text-[#FF2B06] mb-3 block">
              Gallery
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white font-bold">
              Moments That Inspire
            </h2>
          </div>
          <p className="text-sm text-white/35 max-w-xs">
            {/* Glimpses from past events and our vibrant community. */}
          </p>
        </motion.div>

        {/* Asymmetric grid */}
        {/* <div className="grid grid-cols-2 sm:grid-cols-4 auto-rows-[180px] sm:auto-rows-[220px] lg:auto-rows-[260px] gap-2 sm:gap-3">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={`${img.span} relative overflow-hidden rounded-lg sm:rounded-xl group cursor-pointer`}
            >
              <ImageWithFallback
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out will-change-transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </motion.div>
          ))}
        </div> */}
      </div>
      <div className="w-full h-[40vh] sm:h-[50vh] lg:h-[60vh] overflow-hidden">
        <DomeGallery
          fit={0.8}
          minRadius={typeof window !== 'undefined' && window.innerWidth < 640 ? 400 : 900}
          maxVerticalRotationDeg={0}
          segments={34}
          dragDampening={2}
          grayscale={false}
          openedImageWidth="min(400px, 85vw)"
          openedImageHeight="min(400px, 85vw)"
        />
      </div>
    </section>
  );
}
