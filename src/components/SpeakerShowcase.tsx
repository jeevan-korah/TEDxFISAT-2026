// import { motion } from "motion/react";

// type Speaker = {
//   name: string;
//   role: string;
//   tagline: string;
//   image: string;
//   content: {
//     text: string;
//     highlight?: boolean;
//   }[];
// };

// const speakers: Speaker[] = [
//   {
//     name: "Anna Susan Roy",
//     role: "Fashion Actor & Model",
//     tagline: "Rising star in fashion and entertainment.",
//     image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
//     content: [
//       { text: "Delivering " },
//       { text: "Memorable & Talented", highlight: true },
//       { text: " performances in films and collaborations with top brands as " },
//       { text: "actress.", highlight: true },
//     ],
//   },
//   {
//     name: "Advin Roy",
//     role: "Product Designer at Google",
//     tagline: "Mentor & AI-powered product builder.",
//     image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
//     content: [
//       { text: "Empowering next generation of designers through " },
//       { text: "Thoughtful & Inclusive Design", highlight: true },
//       { text: " in " },
//       { text: "user-centric solutions.", highlight: true },
//     ],
//   },
//   {
//     name: "Dr. Meera Nair",
//     role: "Neuroscientist & Researcher",
//     tagline: "Exploring the science behind human potential.",
//     image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
//     content: [
//       { text: "Bridging " },
//       { text: "Neuroscience & Human Creativity", highlight: true },
//       { text: " to unlock the future of " },
//       { text: "cognitive innovation.", highlight: true },
//     ],
//   },
//   {
//     name: "Arjun Menon",
//     role: "Climate Entrepreneur",
//     tagline: "Building scalable sustainability startups.",
//     image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
//     content: [
//       { text: "Driving impact through " },
//       { text: "Sustainable Innovation", highlight: true },
//       { text: " and bold solutions for a " },
//       { text: "greener tomorrow.", highlight: true },
//     ],
//   },
//   {
//     name: "Sana Iqbal",
//     role: "Digital Creator & Storyteller",
//     tagline: "Redefining narratives in the digital age.",
//     image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
//     content: [
//       { text: "Transforming stories into " },
//       { text: "Powerful Digital Movements", highlight: true },
//       { text: " that inspire global " },
//       { text: "communities.", highlight: true },
//     ],
//   },
//   {
//     name: "Rahul Verma",
//     role: "AI Startup Founder",
//     tagline: "Shaping the future of intelligent systems.",
//     image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
//     content: [
//       { text: "Building the next wave of " },
//       { text: "AI-driven Products", highlight: true },
//       { text: " that redefine how humans and machines " },
//       { text: "collaborate.", highlight: true },
//     ],
//   },
// ];

// export const SpeakerShowcase: React.FC = () => {
//   return (
//     <section
//       id="speakers"
//       className="relative py-16 bg-[#0a0a0a] overflow-hidden"
//     >
//       <div className="max-w-6xl mx-auto px-5 sm:px-6">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 16 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//           className="text-center mb-14 sm:mb-20"
//         >
//           {/* <span className="text-xs tracking-[0.2em] uppercase text-[#FF2B06] block mb-2">
//             Speakers
//           </span>

//           <h2 className="text-2xl sm:text-3xl font-semibold text-white leading-tight">
//             Voices That{" "}
//             <span className="text-white/40 italic font-light">
//               Move the World
//             </span>
//           </h2>

//           <p className="text-sm text-white/40 mt-3">
//             Thinkers, builders, storytellers — each with an idea worth
//             spreading.
//           </p> */}
//           <span className="text-xs tracking-[0.15em] uppercase text-[#FF2B06] mb-3 block">
//             Speakers
//           </span>
//           <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white font-bold mb-4">
//             Voices That{" "}
//             <span className="text-white/40 italic font-light">
//               Move the World
//             </span>
//           </h2>
//           <p className="text-base sm:text-lg text-white/40 max-w-lg mx-auto">
//             Thinkers, builders, storytellers — each with an idea worth
//             spreading.
//           </p>
//         </motion.div>

//         {/* Speakers */}
//         <div className="space-y-10">
//           {speakers.map((speaker, index) => {
//             const isReverse = index % 2 !== 0;

//             return (
//               <div key={index}>
//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, y: 20 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.5 }}
//                   className={`flex flex-col md:flex-row items-center gap-8 text-center md:text-left md:gap-12 ${
//                     isReverse ? "md:flex-row-reverse" : ""
//                   }`}
//                 >
//                   {/* Image */}
//                   <div className="flex-shrink-0">
//                     <div className="relative rounded-lg overflow-hidden border border-white/10">
//                       <img
//                         src={`${speaker.image}?auto=format&fit=crop&w=500&q=80`}
//                         alt={speaker.name}
//                         className="w-[200px] sm:w-[220px] h-[260px] object-cover grayscale hover:grayscale-0 transition duration-500"
//                       />
//                     </div>
//                   </div>

//                   {/* Content */}
//                   <div className="flex-1">
//                     <p className="text-[11px] uppercase tracking-widest text-white/30 mb-2">
//                       {speaker.tagline}
//                     </p>

//                     <h3 className="text-xl sm:text-2xl font-medium text-white leading-snug mb-4">
//                       "
//                       {speaker.content.map((segment, i) => (
//                         <span
//                           key={i}
//                           className={
//                             segment.highlight
//                               ? "text-[#ed0028]"
//                               : "text-white/90"
//                           }
//                         >
//                           {segment.text}
//                         </span>
//                       ))}
//                       "
//                     </h3>

//                     <div className="flex items-center justify-center md:justify-start gap-2 text-sm">
//                       <span className="text-white font-medium">
//                         {speaker.name}
//                       </span>
//                       <span className="text-white/30">•</span>
//                       <span className="text-white/40 text-xs">
//                         {speaker.role}
//                       </span>
//                     </div>
//                   </div>
//                 </motion.div>
//                 {index !== speakers.length - 1 && (
//                   <div className="mt-16">
//                     <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// };

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Speaker = {
  name: string;
  role: string;
  tagline: string;
  image: string;
  content: {
    text: string;
    highlight?: boolean;
  }[];
};

// const speakers: Speaker[] = [
//   {
//     name: "Anna Susan Roy",
//     role: "Fashion Actor & Model",
//     tagline: "Rising star in fashion and entertainment.",
//     image: jeevanImage,
//     content: [
//       { text: "Delivering " },
//       { text: "Memorable & Talented", highlight: true },
//       { text: " performances in films and collaborations with top brands as " },
//       { text: "actress.", highlight: true },
//     ],
//   },
//   {
//     name: "Advin Roy",
//     role: "Product Designer at Google",
//     tagline: "Mentor & AI-powered product builder.",
//     image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
//     content: [
//       { text: "Empowering next generation of designers through " },
//       { text: "Thoughtful & Inclusive Design", highlight: true },
//       { text: " in " },
//       { text: "user-centric solutions.", highlight: true },
//     ],
//   },
//   {
//     name: "Dr. Meera Nair",
//     role: "Neuroscientist & Researcher",
//     tagline: "Exploring the science behind human potential.",
//     image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
//     content: [
//       { text: "Bridging " },
//       { text: "Neuroscience & Human Creativity", highlight: true },
//       { text: " to unlock the future of " },
//       { text: "cognitive innovation.", highlight: true },
//     ],
//   },
//   {
//     name: "Arjun Menon",
//     role: "Climate Entrepreneur",
//     tagline: "Building scalable sustainability startups.",
//     image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
//     content: [
//       { text: "Driving impact through " },
//       { text: "Sustainable Innovation", highlight: true },
//       { text: " and bold solutions for a " },
//       { text: "greener tomorrow.", highlight: true },
//     ],
//   },
//   {
//     name: "Sana Iqbal",
//     role: "Digital Creator & Storyteller",
//     tagline: "Redefining narratives in the digital age.",
//     image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
//     content: [
//       { text: "Transforming stories into " },
//       { text: "Powerful Digital Movements", highlight: true },
//       { text: " that inspire global " },
//       { text: "communities.", highlight: true },
//     ],
//   },
//   {
//     name: "Rahul Verma",
//     role: "AI Startup Founder",
//     tagline: "Shaping the future of intelligent systems.",
//     image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
//     content: [
//       { text: "Building the next wave of " },
//       { text: "AI-driven Products", highlight: true },
//       { text: " that redefine how humans and machines " },
//       { text: "collaborate.", highlight: true },
//     ],
//   },
// ];

// const speakers: Speaker[] = [
//   // {
//   //   name: "Akhil Sreekumar",
//   //   role: "Social Media Influencer & Glitter Artist",
//   //   tagline: "Art That Shines Beyond Canvas",
//   //   image: AkhilSreekumar, // replace with actual import or image URL
//   //   content: [
//   //     {
//   //       text: "Exploring how creativity can transform ordinary expression into ",
//   //     },
//   //     { text: "immersive visual storytelling", highlight: true },
//   //     {
//   //       text: " that builds identity, confidence, and community in the digital age.",
//   //     },
//   //   ],
//   // },
//   // {
//   //   name: "Sabareesh",
//   //   role: "Standup Comedian & Marketer",
//   //   tagline: "Humor Meets Human Insight",
//   //   image: AkhilSreekumar,
//   //   content: [
//   //     { text: "Decoding how " },
//   //     { text: "everyday cultural moments", highlight: true },
//   //     {
//   //       text: " can become powerful tools for connection, relatability, and impact through comedy.",
//   //     },
//   //   ],
//   // },
//   // {
//   //   name: "Abhijith Anilkumar",
//   //   role: "Singer & Performer",
//   //   tagline: "Tradition Reimagined Through Sound",
//   //   image: AkhilSreekumar,
//   //   content: [
//   //     { text: "Blending " },
//   //     {
//   //       text: "Carnatic heritage with contemporary performance",
//   //       highlight: true,
//   //     },
//   //     {
//   //       text: " to redefine how classical music resonates with modern audiences.",
//   //     },
//   //   ],
//   // },
//   // {
//   //   name: "Sohan Roy",
//   //   role: "Entrepreneur & Visionary Leader",
//   //   tagline: "Leadership That Builds Legacies",
//   //   image: "./speakers/sohan.png",
//   //   content: [
//   //     { text: "Sharing insights on how bold vision and " },
//   //     { text: "purpose-driven leadership", highlight: true },
//   //     {
//   //       text: " can transform industries and inspire sustainable global impact.",
//   //     },
//   //   ],
//   // },
//   // {
//   //   name: "Sohan Roy",
//   //   role: "Entrepreneur & Visionary Leader",
//   //   tagline: "Leadership That Builds Legacies",
//   //   image: "./speakers/nipun.png",
//   //   content: [
//   //     { text: "Sharing insights on how bold vision and " },
//   //     { text: "purpose-driven leadership", highlight: true },
//   //     {
//   //       text: " can transform industries and inspire sustainable global impact.",
//   //     },
//   //   ],
//   // },
//   // {
//   //   name: "Sohan Roy",
//   //   role: "Entrepreneur & Visionary Leader",
//   //   tagline: "Leadership That Builds Legacies",
//   //   image: "./speakers/navaneeth.png",
//   //   content: [
//   //     { text: "Sharing insights on how bold vision and " },
//   //     { text: "purpose-driven leadership", highlight: true },
//   //     {
//   //       text: " can transform industries and inspire sustainable global impact.",
//   //     },
//   //   ],
//   // },
//   // {
//   //   name: "Sohan Roy",
//   //   role: "Entrepreneur & Visionary Leader",
//   //   tagline: "Leadership That Builds Legacies",
//   //   image: "./speakers/abhijith.png",
//   //   content: [
//   //     { text: "Sharing insights on how bold vision and " },
//   //     { text: "purpose-driven leadership", highlight: true },
//   //     {
//   //       text: " can transform industries and inspire sustainable global impact.",
//   //     },
//   //   ],
//   // },
// ];

const speakers: Speaker[] = [
  {
    name: "Abhijith Anilkumar",
    role: "Singer & Performer",
    tagline: "Tradition Reimagined Through Sound",
    image: "./speakers/abhijith.png",
    content: [
      { text: "A playback singer with strong " },
      { text: "Carnatic roots and powerful stage presence", highlight: true },
      { text: ", performing across Malayalam, Tamil, and Telugu industries." },
      { text: " Winner of " },
      { text: "Super4 Season 2", highlight: true },
      { text: " and lead singer of Masala Coffee." },
    ],
  },
  {
    name: "Dr. Sohan Roy",
    role: "Entrepreneur, Naval Architect & Filmmaker",
    tagline: "Leadership That Builds Legacies",
    image: "./speakers/sohan.png",
    content: [
      { text: "Founder and CEO of " },
      { text: "Aries Group", highlight: true },
      {
        text: ", a UAE-based multinational across maritime and media industries.",
      },
      { text: " Creator of " },
      { text: "Project Indywood", highlight: true },
      { text: " and filmmaker of the award-winning DAM999." },
    ],
  },
  {
    name: "Nipun Viju",
    role: "Fitness Entrepreneur",
    tagline: "Building Strength Beyond the Gym",
    image: "./speakers/nipun.png",
    content: [
      { text: "Founder of " },
      { text: "Dawnage", highlight: true },
      { text: ", a fitness and lifestyle transformation company." },
      { text: " Inspiring people to build " },
      { text: "discipline, strength, and sustainable habits", highlight: true },
      { text: " for long-term health." },
    ],
  },
  {
    name: "Navaneeth P",
    role: "Advocate & Digital Educator",
    tagline: "Making Law Simple and Accessible",
    image: "./speakers/navaneeth.png",
    content: [
      { text: "Known online as " },
      { text: "LawyerBro", highlight: true },
      {
        text: ", Navaneeth simplifies complex legal topics through Malayalam content.",
      },
      { text: " Helping thousands understand " },
      { text: "their rights and the legal system", highlight: true },
      { text: "." },
    ],
  },
  // {
  //   name: "Ameen Al",
  //   role: "Actor & Digital Content Creator",
  //   tagline: "Stories That Connect With Millions",
  //   image: "./speakers/ameen.png",
  //   content: [
  //     { text: "An actor and creator followed by over " },
  //     { text: "1.8 million people", highlight: true },
  //     { text: " across social media." },
  //     { text: " Through storytelling and relatable content, he explores how " },
  //     { text: "films reflect and shape society", highlight: true },
  //     { text: "." },
  //   ],
  // },
  {
    name: "Sabareesh Narayanan",
    role: "Stand-up Comedian",
    tagline: "Malayali Stories, Unfiltered Laughter",
    image: "./speakers/sabreesh.png",
    content: [
      { text: "Popularly known as " },
      { text: "Standup Sabari", highlight: true },
      { text: ", a pioneer of Kerala’s stand-up comedy scene." },
      { text: " Creator of the Malayalam special " },
      { text: "Truly Malayali", highlight: true },
      { text: " with 100+ performances across India and the UAE." },
    ],
  },
  {
    name: "Balram Menon",
    role: "Industrialist & Travel Storyteller",
    tagline: "Discovering the World Through Journey",
    image: "./speakers/balram.png",
    content: [
      { text: "A Kerala-based industrialist who has explored " },
      { text: "54+ countries across the world", highlight: true },
      { text: ", from South America to Europe." },
      {
        text: " Through authentic storytelling featured on Safari Channel, he shares how ",
      },
      {
        text: "travel reshapes perspectives and life choices",
        highlight: true,
      },
      { text: "." },
    ],
  },
  {
    name: "Lenaa Kumar",
    role: "Actor, Author & Psychologist",
    tagline: "Stories That Inspire Self-Discovery",
    image: "./speakers/lena.png",
    content: [
      { text: "An acclaimed actor with " },
      { text: "200+ films across five languages", highlight: true },
      { text: " in a career spanning nearly three decades." },
      {
        text: " Award winner at Filmfare, Kerala State Awards, SIIMA and more, and author of ",
      },
      { text: "The Autobiography of God", highlight: true },
      { text: ", advocating mental health and self-awareness." },
    ],
  },
];
export const SpeakerShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.from(".speakers-header", {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".speakers-header",
          start: "top 80%",
        },
      });

      // Each speaker animation
      gsap.utils.toArray<HTMLElement>(".speaker-row").forEach((row) => {
        const image = row.querySelector(".speaker-image");
        const content = row.querySelectorAll(".speaker-content > *");

        gsap.from(row, {
          opacity: 0,
          y: 60,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: row,
            start: "top 85%",
          },
        });

        // Image scale reveal
        gsap.from(image, {
          scale: 1.1,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: row,
            start: "top 85%",
          },
        });

        // Stagger content
        gsap.from(content, {
          opacity: 0,
          y: 20,
          stagger: 0.15,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: row,
            start: "top 85%",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="speakers"
      ref={sectionRef}
      className="relative py-16 bg-[#0a0a0a] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Header */}
        <div className="speakers-header text-center mb-14 sm:mb-20">
          <span className="text-xs tracking-[0.15em] uppercase text-[#FF2B06] mb-3 block">
            Speakers
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white font-bold mb-4">
            Voices That{" "}
            <span className="text-white/40 italic font-light">
              Move the World
            </span>
          </h2>
          <p className="text-base sm:text-lg text-white/40 max-w-lg mx-auto">
            Thinkers, builders, storytellers - each with an idea worth
            spreading.
          </p>
        </div>

        {/* Speakers */}
        <div className="space-y-10">
          {speakers.map((speaker, index) => {
            const isReverse = index % 2 !== 0;

            return (
              <div key={index}>
                <div
                  className={`speaker-row flex flex-col md:flex-row items-center gap-8 text-center md:text-left md:gap-12 ${
                    isReverse ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Image */}
                  <div className="flex-shrink-0 speaker-image">
                    <div className="relative rounded-lg overflow-hidden ">
                      <img
                        src={`${speaker.image}?auto=format&fit=crop&w=500&q=80`}
                        alt={speaker.name}
                        className="w-[220px] sm:w-[220px] h-[260px] object-cover hover:grayscale-0 transition duration-500"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 speaker-content">
                    <p className="text-[11px] uppercase tracking-widest text-white/30 mb-2">
                      {speaker.tagline}
                    </p>

                    <h3 className="text-xl sm:text-2xl font-medium text-white leading-snug mb-4">
                      "
                      {speaker.content.map((segment, i) => (
                        <span
                          key={i}
                          className={
                            segment.highlight
                              ? "text-[#ed0028]"
                              : "text-white/90"
                          }
                        >
                          {segment.text}
                        </span>
                      ))}
                      "
                    </h3>

                    <div className="flex items-center justify-center md:justify-start gap-2 text-sm">
                      <span className="text-white font-medium">
                        {speaker.name}
                      </span>
                      <span className="text-white/30">•</span>
                      <span className="text-white/40 text-xs">
                        {speaker.role}
                      </span>
                    </div>
                  </div>
                </div>

                {index !== speakers.length - 1 && (
                  <div className="mt-16">
                    <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
