import { motion } from 'motion/react';
import { Clock, Coffee, Mic, Users } from 'lucide-react';

export function Schedule() {
  const scheduleItems = [
    {
      time: '09:00 AM',
      title: 'Registration & Welcome Coffee',
      description: 'Check-in and networking with fellow attendees',
      icon: Coffee,
      type: 'break',
    },
    {
      time: '10:00 AM',
      title: 'Opening Ceremony',
      description: 'Welcome address and introduction to TEDxFISAT',
      icon: Mic,
      type: 'session',
    },
    {
      time: '10:30 AM',
      title: 'Session 1: Technology & Innovation',
      description: 'Dr. Priya Menon • Arjun Krishnan',
      icon: Mic,
      type: 'session',
    },
    {
      time: '12:00 PM',
      title: 'Lunch Break',
      description: 'Complimentary lunch and networking',
      icon: Coffee,
      type: 'break',
    },
    {
      time: '01:30 PM',
      title: 'Session 2: Art & Culture',
      description: 'Maya Sharma • Creative Expression Panel',
      icon: Mic,
      type: 'session',
    },
    {
      time: '03:00 PM',
      title: 'Refreshment Break',
      description: 'Coffee and snacks',
      icon: Coffee,
      type: 'break',
    },
    {
      time: '03:30 PM',
      title: 'Session 3: Sustainability & Future',
      description: 'Raj Patel • Environmental Innovation',
      icon: Mic,
      type: 'session',
    },
    {
      time: '05:00 PM',
      title: 'Networking Session',
      description: 'Connect with speakers and attendees',
      icon: Users,
      type: 'break',
    },
    {
      time: '06:00 PM',
      title: 'Closing Remarks',
      description: 'Event wrap-up and thank you',
      icon: Mic,
      type: 'session',
    },
  ];

  return (
    <section id="schedule" className="py-20 md:py-32 bg-gradient-to-br from-black via-[#0a0a0a] to-[#1a0505] text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4">
            <span className="text-[#FF2B06] uppercase tracking-wider font-bold">Event Schedule</span>
          </div>
          <h2 className="text-4xl md:text-6xl mb-6 font-bold">
            A Day Of Ideas
          </h2>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto font-light">
            Experience a carefully curated journey through innovation, creativity, and inspiration
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-12 top-0 bottom-0 w-0.5 bg-white/20" />

            {scheduleItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="relative mb-8 last:mb-0"
              >
                <div className="flex gap-6 md:gap-8">
                  {/* Time indicator */}
                  <div className="flex-shrink-0">
                    <div
                      className={`w-16 h-16 md:w-24 md:h-24 rounded-full flex items-center justify-center relative z-10 ${
                        item.type === 'session'
                          ? 'bg-[#FF2B06]'
                          : 'bg-white/10 backdrop-blur-sm'
                      }`}
                    >
                      <item.icon className="w-6 h-6 md:w-8 md:h-8 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-8">
                    <div className="flex items-center gap-3 mb-2">
                      <Clock className="w-4 h-4 text-[#FF2B06]" />
                      <span className="text-[#FF2B06] font-bold">{item.time}</span>
                    </div>
                    <h3 className="text-xl md:text-2xl mb-2 font-bold">{item.title}</h3>
                    <p className="text-white/70 font-light">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-white/60 font-light">
            *Schedule subject to change. All times are in IST.
          </p>
        </motion.div>
      </div>
    </section>
  );
}