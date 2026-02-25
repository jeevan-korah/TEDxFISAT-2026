"use client";
import { motion } from "motion/react";
import { useState, useEffect } from "react";

type team = {
  name: string;
  role: string;
  image: string;
  description: string;
}[];

const teamData: team = [
  {
    name: "T D Ramakrishnan",
    role: "Novelist & Translator",
    image: "/speakerprev/speaker6.webp",
    description:
      "Award-winning novelist and translator, author of best-selling novels Francis Itty Cora and Sugandhi Enna Andal Devanayaki. Recipient of Kerala Sahitya Akademi Award.",
  },
  {
    name: "Rahib Mohamed",
    role: "Lifestyle Wellness Coach",
    image: "/speakerprev/speaker3.webp",
    description:
      "Fitness innovator and founder of DayZero Wellness. Philosophy: 'I train your MIND, your BODY follows'—inspiring holistic wellness transformations globally.",
  },
  {
    name: "Dr Anju Suraj",
    role: "Trauma-Informed Psychologist",
    image: "/speakerprev/speaker2.webp",
    description:
      "Psychologist, social worker, and child rights advocate. Founder of Swaraksha and Aatmasaukhya, dedicated to mental health and child protection.",
  },
  {
    name: "Dr Fathima Saheer",
    role: "Consultant Pediatrician",
    image: "/speakerprev/speaker5.webp",
    description:
      "Pediatrician and parenting expert sharing insights on child development and positive parenting through her YouTube channel and media appearances.",
  },
  {
    name: "Anusha Andrews",
    role: "Journalist",
    image: "/speakerprev/speaker4.webp",
    description:
      "Fearless journalist known for insightful political reporting. Advocates for social change and women's empowerment in the political landscape.",
  },
  {
    name: "Gouri Krishna",
    role: "Integrative Nutrition Coach",
    image: "/speakerprev/speaker1.webp",
    description:
      "Certified health coach and nutritionist specializing in integrative wellness. Senior Nutritionist at Harmony Wellness Concepts.",
  },
  {
    name: "C Prathapmohan Nair",
    role: "Real Estate & Finance Expert",
    image: "/speakerprev/speaker7.webp",
    description:
      "Infrastructure planning expert who led PPP programs across multiple countries. Key contributor to Smart City projects and industrial corridors.",
  },
  {
    name: "Salini",
    role: "Media Professional & Author",
    image: "/speakerprev/speaker8.webp",
    description:
      "Award-winning radio jockey, TV presenter, and published author. Casting director for acclaimed films including Malik and Malayankunju.",
  },
];

const Team = () => {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const [showTapHint, setShowTapHint] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    let scrollTimer: NodeJS.Timeout;

    const handleScroll = () => {
      if (!hasInteracted) {
        setShowTapHint(true);

        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
          setShowTapHint(false);
        }, 3000);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(scrollTimer);
    };
  }, [hasInteracted]);

  const handleCardClick = (index: number) => {
    setActiveCard(activeCard === index ? null : index);
    setHasInteracted(true);
    setShowTapHint(false);
  };

  return (
    <section>
      <div className="lg:py-20 sm:py-16 py-8">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 xl:px-16">
          <div className="flex flex-col items-center justify-center gap-16">
            <motion.div
              initial={{ y: -40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              className="max-w-xl mx-auto flex flex-col items-center justify-center text-center gap-4"
            >
              <div className="flex flex-col items-center justify-center gap-3">
                <span className="text-xs tracking-[0.15em] uppercase text-[#FF2B06] mb-1 block">
                  Speakers
                </span>
                <h2 className="text-3xl md:text-5xl font-semibold text-accent">
                  Previous Speakers
                </h2>
                <p className="text-base font-normal text-muted-foreground">
                  Meet the inspiring voices who have graced our stage and
                  continue to spread ideas worth sharing.
                </p>
              </div>
            </motion.div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 w-full">
              {teamData?.map((value, index) => {
                return (
                  <motion.div
                    key={index}
                    initial={{ y: 40, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.8,
                      delay: index * 0.1,
                      ease: [0.21, 0.47, 0.32, 0.98],
                    }}
                    className="group flex flex-col items-start gap-6"
                  >
                    <div
                      className="relative w-full h-80 overflow-hidden group/image cursor-pointer"
                      onClick={() => handleCardClick(index)}
                    >
                      <img
                        src={value.image}
                        alt="team-img"
                        height={325}
                        width={270}
                        className="w-full h-full object-cover grayscale"
                      />

                      {/* Tap hint - only shown on mobile when scrolling */}
                      <div
                        className={`absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center pointer-events-none transition-opacity duration-300 md:hidden ${
                          showTapHint && activeCard !== index
                            ? "opacity-100"
                            : "opacity-0"
                        }`}
                      >
                        <div className="bg-white/90 px-4 py-2 rounded-full">
                          <p className="text-xs font-medium text-gray-900">
                            Tap to learn more
                          </p>
                        </div>
                      </div>

                      {/* Description overlay */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-t from-gray-950/95 via-gray-950/80 to-gray-950/40 transition-opacity duration-300 flex items-end justify-start p-6 ${
                          activeCard === index
                            ? "opacity-100"
                            : "opacity-0 md:group-hover/image:opacity-100"
                        }`}
                      >
                        <p
                          className={`text-sm font-normal text-white leading-relaxed transform transition-all duration-300 delay-100 ${
                            activeCard === index
                              ? "translate-y-0 opacity-100"
                              : "translate-y-4 opacity-0 md:group-hover/image:translate-y-0 md:group-hover/image:opacity-100"
                          }`}
                        >
                          {value.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-xl font-medium text-accent">
                        {value.name}
                      </h3>
                      <p className="text-sm font-normal text-muted-foreground">
                        {value.role}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
// "use client";
// import { Dribbble, Instagram, Linkedin, Twitter } from "lucide-react";
// import { motion } from "motion/react";

// type team = {
//   name: string;
//   role: string;
//   image: string;
//   socials: {
//     icon: React.ReactNode;
//     link: string;
//   }[];
// }[];

// const teamData: team = [
//   {
//     name: "Martha Finley",
//     role: "Creative Director",
//     image: "https://images.shadcnspace.com/assets/team/team-img-5.webp",
//     socials: [
//       {
//         icon: <Instagram size={16} />,
//         link: "#",
//       },
//       {
//         icon: <Dribbble size={16} />,
//         link: "#",
//       },
//       {
//         icon: <Linkedin size={16} />,
//         link: "#",
//       },
//     ],
//   },
//   {
//     name: "Martha Finley",
//     role: "Creative Director",
//     image: "https://images.shadcnspace.com/assets/team/team-img-5.webp",
//     socials: [
//       {
//         icon: <Instagram size={16} />,
//         link: "#",
//       },
//       {
//         icon: <Dribbble size={16} />,
//         link: "#",
//       },
//       {
//         icon: <Linkedin size={16} />,
//         link: "#",
//       },
//     ],
//   },
//   {
//     name: "Martha Finley",
//     role: "Creative Director",
//     image: "https://images.shadcnspace.com/assets/team/team-img-5.webp",
//     socials: [
//       {
//         icon: <Instagram size={16} />,
//         link: "#",
//       },
//       {
//         icon: <Dribbble size={16} />,
//         link: "#",
//       },
//       {
//         icon: <Linkedin size={16} />,
//         link: "#",
//       },
//     ],
//   },
//   {
//     name: "Martha Finley",
//     role: "Creative Director",
//     image: "https://images.shadcnspace.com/assets/team/team-img-5.webp",
//     socials: [
//       {
//         icon: <Instagram size={16} />,
//         link: "#",
//       },
//       {
//         icon: <Dribbble size={16} />,
//         link: "#",
//       },
//       {
//         icon: <Linkedin size={16} />,
//         link: "#",
//       },
//     ],
//   },
//   {
//     name: "Martha Finley",
//     role: "Creative Director",
//     image: "https://images.shadcnspace.com/assets/team/team-img-5.webp",
//     socials: [
//       {
//         icon: <Instagram size={16} />,
//         link: "#",
//       },
//       {
//         icon: <Dribbble size={16} />,
//         link: "#",
//       },
//       {
//         icon: <Linkedin size={16} />,
//         link: "#",
//       },
//     ],
//   },
//   {
//     name: "Floyd Miles",
//     role: "Marketing Strategist",
//     image: "https://images.shadcnspace.com/assets/team/team-img-6.webp",
//     socials: [
//       {
//         icon: <Instagram size={16} />,
//         link: "#",
//       },
//       {
//         icon: <Dribbble size={16} />,
//         link: "#",
//       },
//       {
//         icon: <Linkedin size={16} />,
//         link: "#",
//       },
//     ],
//   },
//   {
//     name: "Glenna Snyder",
//     role: "Lead Designer",
//     image: "https://images.shadcnspace.com/assets/team/team-img-7.webp",
//     socials: [
//       {
//         icon: <Instagram size={16} />,
//         link: "#",
//       },
//       {
//         icon: <Dribbble size={16} />,
//         link: "#",
//       },
//       {
//         icon: <Linkedin size={16} />,
//         link: "#",
//       },
//     ],
//   },
//   {
//     name: "Albert Flores",
//     role: "UX/UI Developer",
//     image: "https://images.shadcnspace.com/assets/team/team-img-8.webp",
//     socials: [
//       {
//         icon: <Instagram size={16} />,
//         link: "#",
//       },
//       {
//         icon: <Dribbble size={16} />,
//         link: "#",
//       },
//       {
//         icon: <Linkedin size={16} />,
//         link: "#",
//       },
//     ],
//   },
// ];

// const Team = () => {
//   return (
//     <section>
//       <div className="lg:py-20 sm:py-16 py-8">
//         <div className="mx-auto max-w-7xl px-4 lg:px-8 xl:px-16">
//           <div className="flex flex-col items-center justify-center gap-16">
//             <motion.div
//               initial={{ y: -40, opacity: 0 }}
//               whileInView={{ y: 0, opacity: 1 }}
//               viewport={{ once: true }}
//               transition={{
//                 duration: 0.8,
//                 ease: [0.21, 0.47, 0.32, 0.98],
//               }}
//               className="max-w-xl mx-auto flex flex-col items-center justify-center text-center gap-4"
//             >
//               <div className="flex flex-col items-center justify-center gap-3">
//                 <h2 className="text-3xl md:text-5xl font-semibold text-accent">
//                   Previous Speakers
//                 </h2>
//                 <p className="text-base font-normal text-muted-foreground">
//                   Meet the inspiring voices who have graced our stage and
//                   continue to spread ideas worth sharing.
//                 </p>
//               </div>
//             </motion.div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
//               {teamData?.map((value, index) => {
//                 return (
//                   <motion.div
//                     key={index}
//                     initial={{ y: 40, opacity: 0 }}
//                     whileInView={{ y: 0, opacity: 1 }}
//                     viewport={{ once: true }}
//                     transition={{
//                       duration: 0.8,
//                       delay: index * 0.1,
//                       ease: [0.21, 0.47, 0.32, 0.98],
//                     }}
//                     className="group flex flex-col items-start gap-6"
//                   >
//                     <div className="relative w-full h-80 overflow-hidden">
//                       <img
//                         src={value.image}
//                         alt="team-img"
//                         height={325}
//                         width={270}
//                         className="w-full h-full object-cover"
//                       />
//                       <div className="absolute inset-0 bg-gray-950/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-5">
//                         <div className="flex gap-2">
//                           {value.socials.map((social, idx) => (
//                             <a
//                               key={idx}
//                               href={social.link}
//                               target="_blank"
//                               className="flex w-fit bg-white p-3 rounded-full hover:opacity-80 transition-opacity duration-300"
//                             >
//                               {social.icon}
//                             </a>
//                           ))}
//                         </div>
//                       </div>
//                     </div>
//                     <div className="flex flex-col gap-1">
//                       <h3 className="text-xl font-medium text-accent">
//                         {value.name}
//                       </h3>
//                       <p className="text-sm font-normal text-muted-foreground">
//                         {value.role}
//                       </p>
//                     </div>
//                   </motion.div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Team;
