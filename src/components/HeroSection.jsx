import React from "react";
import { motion } from "framer-motion";

const infoBoxes = [
  {
    title: "Innovation",
    text: "We inspire creative problem-solving through technology, encouraging new ideas and hands-on projects.",
  },
  {
    title: "Collaboration",
    text: "A platform where students connect, learn, and grow together through teamwork and mentorship.",
  },
  {
    title: "Excellence",
    text: "Empowering the next generation of tech leaders through skill development and knowledge sharing.",
  },
];

export default function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-center h-[90vh] text-center px-6 overflow-hidden bg-gradient-to-b from-[#001a33] via-[#002244] to-[#0a0f1a] text-white">
      {/* Glowing ambient background shapes */}
      <motion.div
        className="absolute w-[700px] h-[700px] rounded-full bg-sky-500/20 blur-[140px] top-[-200px] left-[-200px]"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full bg-indigo-500/20 blur-[120px] bottom-[-150px] right-[-150px]"
        animate={{ scale: [1.2, 1, 1.2] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      {/* Hero Heading */}
      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight"
      >
        <span className="text-[#FFD700]">Computer Science</span> Society
      </motion.h1>

      {/* Subheading */}
      <motion.p
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto"
      >
        GCU Lahore's CS Society unites innovators, learners, and future tech leaders
        through events, workshops, and collaborative projects.
      </motion.p>

      {/* CTA */}
      <motion.a
        href="/register"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="mt-10 px-10 py-4 bg-gradient-to-r from-[#FFD700] to-[#ffb700] text-black font-semibold rounded-full shadow-lg hover:shadow-[#FFD700]/40 hover:scale-105 transition-transform"
      >
        Join Us
      </motion.a>

      {/* Info Boxes */}
      <motion.div
        className="grid md:grid-cols-3 gap-6 mt-16 max-w-6xl w-full"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.2 } },
        }}
      >
        {infoBoxes.map((item, index) => (
          <motion.div
            key={index}
            className="p-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transform transition-all duration-500"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-2xl font-bold text-[#FFD700] mb-2">{item.title}</h4>
            <p className="text-white/80 text-sm md:text-base">{item.text}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
