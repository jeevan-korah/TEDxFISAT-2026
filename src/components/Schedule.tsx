import { motion } from 'motion/react';
import { Coffee, Mic, Users } from 'lucide-react';

const schedule = [
  { time: '09:00', title: 'Registration & Welcome Coffee', desc: 'Check-in and networking', icon: Coffee, type: 'break' as const },
  { time: '10:00', title: 'Opening Ceremony', desc: 'Welcome address', icon: Mic, type: 'talk' as const },
  { time: '10:30', title: 'Session 1 — Technology & Innovation', desc: 'Dr. Priya Menon  ·  Arjun Krishnan', icon: Mic, type: 'talk' as const },
  { time: '12:00', title: 'Lunch Break', desc: 'Complimentary lunch & networking', icon: Coffee, type: 'break' as const },
  { time: '13:30', title: 'Session 2 — Art & Culture', desc: 'Maya Sharma  ·  Creative Expression Panel', icon: Mic, type: 'talk' as const },
  { time: '15:00', title: 'Refreshment Break', desc: 'Coffee and snacks', icon: Coffee, type: 'break' as const },
  { time: '15:30', title: 'Session 3 — Sustainability & Future', desc: 'Raj Patel  ·  Environmental Innovation', icon: Mic, type: 'talk' as const },
  { time: '17:00', title: 'Networking Session', desc: 'Connect with speakers & attendees', icon: Users, type: 'break' as const },
  { time: '18:00', title: 'Closing Remarks', desc: 'Event wrap-up', icon: Mic, type: 'talk' as const },
];

export function Schedule() {
  return (
    <section id="schedule" className="py-24 sm:py-32 bg-black text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-14 sm:mb-20"
        >
          <span className="text-xs tracking-[0.15em] uppercase text-[#FF2B06] mb-3 block">
            Schedule
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            A Day Of Ideas
          </h2>
          <p className="text-base sm:text-lg text-white/40">
            A curated journey through innovation, creativity, and inspiration.
          </p>
        </motion.div>

        <div className="max-w-3xl">
          {schedule.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="group relative flex gap-4 sm:gap-6"
            >
              {/* Timeline spine */}
              <div className="flex flex-col items-center pt-1">
                <div
                  className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                    item.type === 'talk' ? 'bg-[#FF2B06]' : 'bg-white/20'
                  }`}
                />
                {i < schedule.length - 1 && (
                  <div className="w-px flex-1 bg-white/[0.06] my-1" />
                )}
              </div>

              {/* Content */}
              <div className={`flex-1 pb-8 sm:pb-10 ${i === schedule.length - 1 ? 'pb-0' : ''}`}>
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="text-xs sm:text-sm font-mono text-white/30 tabular-nums w-12 shrink-0">
                    {item.time}
                  </span>
                  <h3
                    className={`text-sm sm:text-base font-medium ${
                      item.type === 'talk' ? 'text-white' : 'text-white/50'
                    }`}
                  >
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-white/30 pl-[3.75rem] sm:ml-0 sm:pl-[3.75rem]">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xs text-white/20 mt-12"
        >
          Schedule subject to change. All times IST.
        </motion.p>
      </div>
    </section>
  );
}