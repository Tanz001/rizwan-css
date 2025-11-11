import React from "react";
import { motion } from "framer-motion";
import EventCard from "../components/EventCard";

const featuredEvents = [
  {
    title: "Hackathon 2025",
    text: "48 hours of coding, innovation, collaboration and creativity!",
    photo: "src/assets/images/hackathong.jpeg",
  },
  {
    title: "AI Workshop",
    text: "Hands-on introduction to Machine Learning and Neural Networks.",
    photo: "src/assets/images/ai.jpeg",
  },
  {
    title: "Cybersecurity Seminar",
    text: "Understanding ethical hacking & defense strategies.",
    photo: "src/assets/images/cyber.jpeg",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#001a33] via-[#002244] to-[#0a0f1a] text-white">

      {/* HERO SECTION */}
      <div className="relative w-full h-[90vh] flex items-center justify-center overflow-hidden px-4">

        {/* Floating Glows */}
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full bg-blue-500/20 blur-[150px]"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <motion.div
          className="absolute w-[450px] h-[450px] rounded-full bg-cyan-400/10 blur-[130px]"
          animate={{ scale: [1.2, 1, 1.2] }}
          transition={{ duration: 7, repeat: Infinity }}
        />

        {/* ✅  LOGO */}
        <motion.img
          src="/logo.jpg"
          alt="CSS Logo"
          className="
            absolute top-16 left-4 
            w-20 sm:w-24 md:w-32 
            rounded-full shadow-2xl border-4 border-white/20
          "
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        />

        {/* HERO TEXT */}
        <motion.div
          className="text-center max-w-3xl mt-20 sm:mt-24 md:mt-0 px-4"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1 }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
            Computer <span className="text-[#FFD700]">Science</span> Society
          </h1>

          <p className="mt-6 text-white/80 text-base sm:text-lg md:text-xl px-2">
            Brightening the path of tech enthusiasts at GCU Lahore —
            empowering students through workshops, competitions, and impactful community experiences.
          </p>

          {/* BUTTONS */}
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="/events"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-sky-600 to-indigo-600 text-white font-semibold shadow-lg hover:shadow-sky-500/50 hover:scale-[1.05] transition"
            >
              Explore Events
            </a>

            <a
              href="/team"
              className="px-6 py-3 rounded-full border border-white/40 text-white font-medium hover:bg-white/10 backdrop-blur-md transition"
            >
              Meet The Team
            </a>
          </div>
        </motion.div>
      </div>

      {/* FEATURED EVENTS */}
      <div className="px-4 sm:px-6 py-24 max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold text-center mb-14"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          Upcoming Highlights
        </motion.h2>

        <motion.div
          className="grid gap-6 sm:gap-10 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.25 } },
          }}
        >
          {featuredEvents.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition"
            >
              <EventCard title={item.title} description={item.text} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
