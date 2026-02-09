import { motion } from 'motion/react';
import { Lightbulb, Users, Rocket, Globe } from 'lucide-react';

export function About() {
  const features = [
    {
      icon: Lightbulb,
      title: 'Innovative Ideas',
      description: 'Discover groundbreaking concepts that challenge conventional thinking',
    },
    {
      icon: Users,
      title: 'Diverse Voices',
      description: 'Experience perspectives from leaders across technology, arts, and science',
    },
    {
      icon: Rocket,
      title: 'Future Forward',
      description: 'Explore solutions shaping tomorrow\'s world',
    },
    {
      icon: Globe,
      title: 'Global Impact',
      description: 'Connect with a community passionate about positive change',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-gradient-to-br from-[#0f0f0f] via-[#1a1a1a] to-[#0a0a0a]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4">
            <span className="text-[#FF2B06] uppercase tracking-wider font-bold">About TEDxFISAT</span>
          </div>
          <h2 className="text-4xl md:text-6xl mb-6 text-white font-bold">
            Beyond Boundaries
          </h2>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto font-light">
            TEDxFISAT is an independently organized TED event bringing together thinkers, 
            innovators, and dreamers to share ideas worth spreading. Our theme "Beyond Boundaries" 
            explores how we can transcend limitations and create meaningful impact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center p-6"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FF2B06]/10 rounded-full mb-4">
                <feature.icon className="w-8 h-8 text-[#FF2B06]" />
              </div>
              <h3 className="text-xl mb-3 text-white font-bold">{feature.title}</h3>
              <p className="text-white/70 font-light">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 bg-gradient-to-br from-black via-[#0a0a0a] to-[#1a0505] text-white rounded-2xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl text-[#FF2B06] mb-2 font-bold">500+</div>
              <div className="text-white/70 font-light">Expected Attendees</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl text-[#FF2B06] mb-2 font-bold">12+</div>
              <div className="text-white/70 font-light">Inspiring Speakers</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl text-[#FF2B06] mb-2 font-bold">8hrs</div>
              <div className="text-white/70 font-light">Of Ideas & Networking</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}