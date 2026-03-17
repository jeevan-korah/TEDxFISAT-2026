import { motion } from "motion/react";
import { Check } from "lucide-react";
import { useState } from "react";

const tickets = [
  {
    id: "student",
    name: "Student",
    price: "₹299",
    popular: true,
    features: [
      "Full day access",
      "All sessions",
      "Lunch & refreshments",
      "Digital certificate",
    ],
  },
  {
    id: "general",
    name: "General",
    price: "₹499",
    features: [
      "Full day access",
      "All sessions",
      "Lunch & refreshments",
      "Networking",
      "Event swag bag",
    ],
  },
];

export function Register() {
  const [selected, setSelected] = useState("student");
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      "Thank you for registering! Confirmation will be sent to your email.",
    );
  };

  return (
    <section id="register" className="py-24 sm:py-32 bg-black">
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
            Registration
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white font-bold mb-4">
            Secure Your Spot
          </h2>
          <p className="text-base sm:text-lg text-white/40 max-w-md mx-auto">
            Limited seats. Book now and be part of this experience.
          </p>
        </motion.div>

        {/* Ticket cards */}
        <div className="grid sm:grid-cols-3 gap-3 sm:gap-4 mb-16 sm:mb-20 max-w-3xl mx-auto">
          {tickets.map((t, i) => {
            const isActive = selected === t.id;
            return (
              <motion.button
                key={t.id}
                type="button"
                onClick={() => setSelected(t.id)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`relative text-left rounded-xl p-5 sm:p-6 border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "border-[#FF2B06]/60 bg-[#FF2B06]/6"
                    : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12]"
                }`}
              >
                {t.popular && (
                  <span className="absolute -top-2.5 right-4 text-[10px] tracking-wider uppercase bg-[#FF2B06] text-white px-2.5 py-0.5 rounded-full font-medium">
                    Popular
                  </span>
                )}
                <div className="mb-4">
                  <h3 className="text-sm text-white/60 font-medium mb-1">
                    {t.name}
                  </h3>
                  <span className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
                    {t.price}
                  </span>
                </div>
                <ul className="space-y-2">
                  {t.features.map((f, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-2 text-xs sm:text-sm text-white/40"
                    >
                      <Check className="w-3.5 h-3.5 text-[#FF2B06] mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                {/* Selection indicator */}
                <div
                  className={`absolute top-5 right-5 w-4 h-4 rounded-full border-2 transition-all duration-200 flex items-center justify-center ${
                    isActive
                      ? "border-[#FF2B06] bg-[#FF2B06]"
                      : "border-white/20"
                  }`}
                >
                  {isActive && (
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Registration form */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="max-w-md mx-auto"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-xs text-white/40 mb-1.5 uppercase tracking-wider"
              >
                Full Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="John Doe"
                className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-lg text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#FF2B06]/50 focus:ring-1 focus:ring-[#FF2B06]/20 transition-all duration-200"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-xs text-white/40 mb-1.5 uppercase tracking-wider"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="you@example.com"
                className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-lg text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#FF2B06]/50 focus:ring-1 focus:ring-[#FF2B06]/20 transition-all duration-200"
              />
            </div>
            <div>
              <label
                htmlFor="phone"
                className="block text-xs text-white/40 mb-1.5 uppercase tracking-wider"
              >
                Phone
              </label>
              <input
                id="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="+91 XXXXXXXXXX"
                className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.08] rounded-lg text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#FF2B06]/50 focus:ring-1 focus:ring-[#FF2B06]/20 transition-all duration-200"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 bg-[#FF2B06] hover:bg-[#e02505] text-white text-sm font-medium rounded-lg active:scale-[0.98] transition-all duration-200 mt-2"
            >
              Complete Registration —{" "}
              {tickets.find((t) => t.id === selected)?.price}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
