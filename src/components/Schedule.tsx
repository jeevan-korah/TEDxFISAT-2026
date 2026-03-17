import { motion } from "motion/react";
import { Coffee, Mic, Users } from "lucide-react";

const schedule = [
  {
    time: "09:30",
    title: "Inauguration Ceremony",
    desc: "Official opening of TEDxFISAT",
    icon: Mic,
    type: "talk" as const,
  },
  {
    time: "10:15",
    title: "Talk by Sohan Roy",
    desc: "Featured speaker session",
    icon: Mic,
    type: "talk" as const,
  },
  {
    time: "10:35",
    title: "Talk by Sabareesh",
    desc: "Featured speaker session",
    icon: Mic,
    type: "talk" as const,
  },
  {
    time: "11:00",
    title: "Short Break",
    desc: "Refreshments & networking",
    icon: Coffee,
    type: "break" as const,
  },
  {
    time: "11:10",
    title: "Talk by Lena",
    desc: "Featured speaker session",
    icon: Mic,
    type: "talk" as const,
  },
  {
    time: "11:30",
    title: "Performance by Sabareesh",
    desc: "Live artistic performance",
    icon: Users,
    type: "talk" as const,
  },
  {
    time: "11:50",
    title: "Talk by Abhijith Anilkumar",
    desc: "Featured speaker session",
    icon: Mic,
    type: "talk" as const,
  },
  {
    time: "12:10",
    title: "Talk by Nipun",
    desc: "Featured speaker session",
    icon: Mic,
    type: "talk" as const,
  },
  {
    time: "12:30",
    title: "Lunch Break",
    desc: "Complimentary lunch & networking",
    icon: Coffee,
    type: "break" as const,
  },
  {
    time: "13:35",
    title: "Networking Bingo",
    desc: "Fun interactive networking activity",
    icon: Users,
    type: "break" as const,
  },
  {
    time: "13:50",
    title: "Talk by Navaneeth Lawyer Bro",
    desc: "Featured speaker session",
    icon: Mic,
    type: "talk" as const,
  },
  {
    time: "14:20",
    title: "Talk by Ameen Al",
    desc: "Featured speaker session",
    icon: Mic,
    type: "talk" as const,
  },
  {
    time: "14:40",
    title: "Afternoon Break",
    desc: "Refreshments & short rest",
    icon: Coffee,
    type: "break" as const,
  },
  {
    time: "14:55",
    title: "Performance by Akhil Sreenivasan",
    desc: "Live artistic performance",
    icon: Users,
    type: "talk" as const,
  },
  {
    time: "15:20",
    title: "Talk by Balme",
    desc: "Featured speaker session",
    icon: Mic,
    type: "talk" as const,
  },
  {
    time: "15:40",
    title: "Games & Activities",
    desc: "Engaging interactive games for attendees",
    icon: Users,
    type: "break" as const,
  },
  {
    time: "16:00",
    title: "Mentalist Performance",
    desc: "Live mentalism & mind reading show",
    icon: Users,
    type: "talk" as const,
  },
  {
    time: "16:30",
    title: "Interactive Session",
    desc: "Open floor audience interaction & Q&A",
    icon: Users,
    type: "break" as const,
  },
  {
    time: "17:00",
    title: "Live Band Performance by FMC",
    desc: "Closing musical performance",
    icon: Mic,
    type: "talk" as const,
  },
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
                    item.type === "talk" ? "bg-[#FF2B06]" : "bg-white/20"
                  }`}
                />
                {i < schedule.length - 1 && (
                  <div className="w-px flex-1 bg-white/[0.06] my-1" />
                )}
              </div>

              {/* Content */}
              <div
                className={`flex-1 pb-8 sm:pb-10 ${i === schedule.length - 1 ? "pb-0" : ""}`}
              >
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="text-xs sm:text-sm font-mono text-white/30 tabular-nums w-12 shrink-0">
                    {item.time}
                  </span>
                  <h3
                    className={`text-sm sm:text-base font-medium ${
                      item.type === "talk" ? "text-white" : "text-white/50"
                    }`}
                  >
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-white/30 ml-[3.75rem]">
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
