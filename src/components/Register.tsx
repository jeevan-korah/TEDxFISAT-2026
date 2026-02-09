import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Check } from 'lucide-react';
import { useState } from 'react';

export function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    ticketType: 'general',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Thank you for registering! You will receive a confirmation email shortly.');
  };

  const ticketTypes = [
    {
      id: 'general',
      name: 'General Admission',
      price: '₹499',
      features: [
        'Full day access',
        'All speaker sessions',
        'Lunch & refreshments',
        'Networking opportunities',
        'Event swag bag',
      ],
    },
    {
      id: 'student',
      name: 'Student Pass',
      price: '₹299',
      features: [
        'Full day access',
        'All speaker sessions',
        'Lunch & refreshments',
        'Student networking',
        'Digital certificate',
      ],
      popular: true,
    },
    {
      id: 'vip',
      name: 'VIP Experience',
      price: '₹999',
      features: [
        'Premium seating',
        'All speaker sessions',
        'VIP lunch & refreshments',
        'Speaker meet & greet',
        'Exclusive event swag',
        'Priority networking',
      ],
    },
  ];

  return (
    <section id="register" className="py-20 md:py-32 bg-gradient-to-br from-black via-[#0a0a0a] to-[#1a0505]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4">
            <span className="text-[#FF2B06] uppercase tracking-wider font-bold">Registration</span>
          </div>
          <h2 className="text-4xl md:text-6xl mb-6 text-white font-bold">
            Secure Your Spot
          </h2>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto font-light">
            Limited seats available. Book your ticket now and be part of this transformative experience
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {ticketTypes.map((ticket, index) => (
            <motion.div
              key={ticket.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative rounded-2xl p-8 ${
                ticket.popular
                  ? 'bg-gradient-to-br from-[#1a0505] via-black to-[#0a0a0a] text-white ring-4 ring-[#FF2B06]'
                  : 'bg-white/5 backdrop-blur-sm text-white'
              }`}
            >
              {ticket.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-[#FF2B06] text-white px-4 py-1 rounded-full text-sm font-bold">
                    Most Popular
                  </span>
                </div>
              )}
              <div className="text-center mb-6">
                <h3 className="text-2xl mb-2 font-bold">{ticket.name}</h3>
                <div className="text-4xl mb-4 font-bold">
                  <span className="text-[#FF2B06]">
                    {ticket.price}
                  </span>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {ticket.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check
                      className="w-5 h-5 flex-shrink-0 mt-0.5 text-[#FF2B06]"
                    />
                    <span className="text-white/90 font-light">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => setFormData({ ...formData, ticketType: ticket.id })}
                className={`w-full font-bold ${
                  ticket.popular
                    ? 'bg-[#FF2B06] hover:bg-[#E02505] text-white'
                    : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                }`}
              >
                Select Ticket
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto bg-white/5 backdrop-blur-sm rounded-2xl p-8"
        >
          <h3 className="text-2xl mb-6 text-center text-white font-bold">Complete Your Registration</h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block mb-2 text-white font-bold">
                Full Name
              </label>
              <Input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter your full name"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
              />
            </div>
            <div>
              <label htmlFor="email" className="block mb-2 text-white font-bold">
                Email Address
              </label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="your.email@example.com"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block mb-2 text-white font-bold">
                Phone Number
              </label>
              <Input
                id="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 XXXXXXXXXX"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-[#FF2B06] hover:bg-[#E02505] text-white py-6 font-bold"
            >
              Complete Registration
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}