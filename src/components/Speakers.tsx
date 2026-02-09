import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Linkedin, Twitter } from 'lucide-react';

export function Speakers() {
  const speakers = [
    {
      name: 'Dr. Priya Menon',
      title: 'AI Ethics Researcher',
      topic: 'The Human Side of AI',
      image: 'https://images.unsplash.com/photo-1749700332031-cf99864959ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHNjaWVudGlzdCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzA2Mjc3Njl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      linkedin: '#',
      twitter: '#',
    },
    {
      name: 'Arjun Krishnan',
      title: 'Tech Entrepreneur',
      topic: 'Building for Billions',
      image: 'https://images.unsplash.com/photo-1659353221012-4b03d33347d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYWxlJTIwZW50cmVwcmVuZXVyJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3MDYyNzc3MHww&ixlib=rb-4.1.0&q=80&w=1080',
      linkedin: '#',
      twitter: '#',
    },
    {
      name: 'Maya Sharma',
      title: 'Digital Artist',
      topic: 'Art in the Metaverse',
      image: 'https://images.unsplash.com/photo-1676134339009-7665cfe7765e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGluZGlhbiUyMGFydGlzdCUyMGNyZWF0aXZlfGVufDF8fHx8MTc3MDYyNzc3MHww&ixlib=rb-4.1.0&q=80&w=1080',
      linkedin: '#',
      twitter: '#',
    },
    {
      name: 'Raj Patel',
      title: 'Climate Scientist',
      topic: 'Sustainable Tomorrow',
      image: 'https://images.unsplash.com/photo-1722600857460-50501b69fd5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0ZWNobm9sb2d5JTIwc3BlYWtlciUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzA2Mjc3Njl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      linkedin: '#',
      twitter: '#',
    },
  ];

  return (
    <section id="speakers" className="py-20 md:py-32 bg-gradient-to-br from-[#1a1a1a] via-[#0f0f0f] to-[#1a0505]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4">
            <span className="text-[#FF2B06] uppercase tracking-wider font-bold">Our Speakers</span>
          </div>
          <h2 className="text-4xl md:text-6xl mb-6 text-white font-bold">
            Meet The Visionaries
          </h2>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto font-light">
            World-class speakers sharing transformative ideas from diverse fields
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {speakers.map((speaker, index) => (
            <motion.div
              key={speaker.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl mb-4 aspect-square">
                <ImageWithFallback
                  src={speaker.image}
                  alt={speaker.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex gap-3">
                      <a
                        href={speaker.linkedin}
                        className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-[#FF2B06] transition-colors"
                      >
                        <Linkedin className="w-5 h-5 text-white" />
                      </a>
                      <a
                        href={speaker.twitter}
                        className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-[#FF2B06] transition-colors"
                      >
                        <Twitter className="w-5 h-5 text-white" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="text-xl mb-1 text-white font-bold">{speaker.name}</h3>
              <p className="text-white/60 mb-2 font-light">{speaker.title}</p>
              <p className="text-[#FF2B06] font-bold">{speaker.topic}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-white/60 font-light">
            And many more inspiring speakers to be announced soon!
          </p>
        </motion.div>
      </div>
    </section>
  );
}