import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MapPin, Building, Car, Train } from 'lucide-react';

const directions = [
  {
    icon: Building,
    title: 'FISAT Main Auditorium',
    lines: ['Hormis Nagar, Mookkannoor', 'Angamaly, Kerala 683577'],
  },
  {
    icon: Car,
    title: 'By Road',
    lines: ['25 km from Cochin International Airport', '15 km from Aluva · Parking available'],
  },
  {
    icon: Train,
    title: 'By Rail',
    lines: ['Angamaly Station — 5 km', 'Aluva Metro — 12 km · Shuttle available'],
  },
];

export function Venue() {
  return (
    <section id="venue" className="py-24 sm:py-32 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 sm:mb-20"
        >
          <span className="text-xs tracking-[0.15em] uppercase text-[#FF2B06] mb-3 block">
            Venue
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white font-bold">
            Find Your Way
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8 lg:gap-12 items-start">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-xl sm:rounded-2xl overflow-hidden aspect-16/10"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1664273891579-22f28332f3c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwY2FtcHVzJTIwYnVpbGRpbmclMjBtb2Rlcm58ZW58MXx8fHwxNzcwNjI3Nzc1fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="FISAT Campus"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6 sm:space-y-8"
          >
            {directions.map((d, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/[0.04] flex items-center justify-center shrink-0">
                  <d.icon className="w-4 h-4 text-[#FF2B06]" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base text-white font-medium mb-1">
                    {d.title}
                  </h3>
                  {d.lines.map((line, j) => (
                    <p key={j} className="text-xs sm:text-sm text-white/40 leading-relaxed">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#FF2B06] hover:text-[#ff5535] transition-colors duration-200 mt-2"
            >
              <MapPin className="w-4 h-4" />
              Open in Google Maps
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}