import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Gallery() {
  const images = [
    {
      src: 'https://images.unsplash.com/photo-1536925155833-43e9c2b2f499?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25mZXJlbmNlJTIwYXVkaWVuY2UlMjBlbmdhZ2VkfGVufDF8fHx8MTc3MDYyNzc3MHww&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Conference audience',
    },
    {
      src: 'https://images.unsplash.com/photo-1759477274012-263d469f0e16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhdWRpdG9yaXVtJTIwZXZlbnR8ZW58MXx8fHwxNzcwNjI3NzcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Modern auditorium',
    },
    {
      src: 'https://images.unsplash.com/photo-1722600857460-50501b69fd5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0ZWNobm9sb2d5JTIwc3BlYWtlciUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzA2Mjc3Njl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Speaker presenting',
    },
    {
      src: 'https://images.unsplash.com/photo-1664273891579-22f28332f3c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwY2FtcHVzJTIwYnVpbGRpbmclMjBtb2Rlcm58ZW58MXx8fHwxNzcwNjI3Nzc1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Campus view',
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-[#1a1a1a] via-[#0f0f0f] to-[#1a0505]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4">
            <span className="text-[#FF2B06] uppercase tracking-wider font-bold">Gallery</span>
          </div>
          <h2 className="text-4xl md:text-6xl mb-6 text-white font-bold">
            Moments That Inspire
          </h2>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto font-light">
            Glimpses from past events and our vibrant community
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative overflow-hidden rounded-2xl aspect-video group cursor-pointer"
            >
              <ImageWithFallback
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}