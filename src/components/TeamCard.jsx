import React from "react";
import { motion } from "framer-motion";

export default function TeamCard({ name, role, photo }) {
  return (
    <motion.div
      className="relative group bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-xl hover:shadow-2xl text-center transition-all duration-500 overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.05 }}
    >
      {/* Glowing background ring */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-sky-500/30 via-indigo-500/30 to-transparent blur-2xl rounded-3xl"></div>

      {/* Profile Image */}
      <div className="relative w-32 h-32 mx-auto mb-4 rounded-full border-4 border-white/20 shadow-lg overflow-hidden">
        <motion.img
          src={photo}
          alt={name}
          className="w-full h-full object-cover rounded-full transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
        />
      </div>

      {/* Info */}
      <h3 className="text-xl font-bold text-white tracking-wide">{name}</h3>
      <p className="text-[#FFD700] font-medium mb-2">{role}</p>

      {/* Accent Line */}
      <div className="h-1 w-16 mx-auto rounded-full bg-gradient-to-r from-sky-400 to-indigo-500"></div>

      {/* Hover Glow Animation */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-sky-500/10 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-all duration-700 rounded-3xl"
      ></motion.div>
    </motion.div>
  );
}
