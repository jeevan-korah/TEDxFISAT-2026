import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MapPin, Building, Car, Train } from 'lucide-react';

export function Venue() {
  return (
    <section id="venue" className="py-20 md:py-32 bg-gradient-to-br from-[#0f0f0f] via-[#1a1a1a] to-[#0a0a0a]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4">
            <span className="text-[#FF2B06] uppercase tracking-wider font-bold">Venue</span>
          </div>
          <h2 className="text-4xl md:text-6xl mb-6 text-white font-bold">
            Find Your Way
          </h2>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto font-light">
            Join us at the state-of-the-art FISAT campus in Angamaly
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-2xl overflow-hidden aspect-video">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1664273891579-22f28332f3c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwY2FtcHVzJTIwYnVpbGRpbmclMjBtb2Rlcm58ZW58MXx8fHwxNzcwNjI3Nzc1fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="FISAT Campus"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-[#FF2B06]/10 rounded-full flex items-center justify-center">
                  <Building className="w-6 h-6 text-[#FF2B06]" />
                </div>
              </div>
              <div>
                <h3 className="text-xl mb-2 text-white font-bold">Federal Institute of Science and Technology</h3>
                <p className="text-white/70 font-light">
                  Main Auditorium, FISAT Campus<br />
                  Hormis Nagar, Mookkannoor, Angamaly<br />
                  Kerala 683577, India
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-[#FF2B06]/10 rounded-full flex items-center justify-center">
                  <Car className="w-6 h-6 text-[#FF2B06]" />
                </div>
              </div>
              <div>
                <h3 className="text-xl mb-2 text-white font-bold">By Road</h3>
                <p className="text-white/70 font-light">
                  25 km from Cochin International Airport<br />
                  15 km from Aluva town<br />
                  Ample parking available on campus
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-[#FF2B06]/10 rounded-full flex items-center justify-center">
                  <Train className="w-6 h-6 text-[#FF2B06]" />
                </div>
              </div>
              <div>
                <h3 className="text-xl mb-2 text-white font-bold">By Rail</h3>
                <p className="text-white/70 font-light">
                  Nearest railway station: Angamaly (5 km)<br />
                  Aluva Metro Station (12 km)<br />
                  Shuttle service available from metro station
                </p>
              </div>
            </div>

            <div className="pt-4">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#FF2B06] hover:underline font-bold"
              >
                <MapPin className="w-5 h-5" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}