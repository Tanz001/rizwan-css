import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#001a33] via-[#002244] to-[#0a0f1a] text-white px-6 py-20">
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-extrabold text-center mb-16"
      >
        About <span className="text-[#FFD700]">Computer Science Society</span>
      </motion.h1>

      {/* Vision & Mission */}
      <motion.div
        className="grid gap-10 md:grid-cols-2 mb-24 max-w-6xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="bg-white/10 backdrop-blur-xl p-10 rounded-3xl border border-white/20 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all">
          <h2 className="text-2xl font-semibold mb-4 text-[#FFD700]">Our Vision</h2>
          <p className="text-white/80 leading-relaxed">
            To empower every student at GCU Lahore to explore technology, innovate, and
            develop practical skills that shape the future of computing.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-xl p-10 rounded-3xl border border-white/20 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all">
          <h2 className="text-2xl font-semibold mb-4 text-[#FFD700]">Our Mission</h2>
          <p className="text-white/80 leading-relaxed">
            To create a collaborative environment where students can learn, share
            knowledge, and participate in workshops, hackathons, and projects,
            fostering growth and innovation.
          </p>
        </div>
      </motion.div>

      {/* Stats Section */}
      <motion.div
        className="grid gap-8 md:grid-cols-3 text-center mb-24 max-w-5xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        {[
          { number: "50+", label: "Events Organized" },
          { number: "200+", label: "Active Members" },
          { number: "10+", label: "Workshops Conducted" },
        ].map((stat, index) => (
          <motion.div
            key={index}
            className="p-8 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-500"
            whileHover={{ y: -5 }}
          >
            <h3 className="text-5xl font-extrabold text-[#FFD700] mb-2">{stat.number}</h3>
            <p className="text-white/80 text-lg">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Call To Action */}
      <motion.div
        className="bg-white/10 backdrop-blur-xl border border-white/20 p-10 rounded-3xl shadow-xl text-center max-w-2xl mx-auto"
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h3 className="text-3xl font-bold mb-4 text-[#FFD700]">Join Our Society</h3>
        <p className="text-white/80 mb-6 leading-relaxed">
          Be part of GCU Lahore’s Computer Science Society to network, learn, and
          participate in exciting tech events and workshops that shape your future.
        </p>
        <a
          href="/register"
          className="px-8 py-3 bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-semibold rounded-full shadow-lg hover:shadow-sky-500/50 hover:scale-105 transition-transform"
        >
          Apply Now
        </a>
      </motion.div>
    </div>
  );
}
