import React from "react";
import { motion } from "framer-motion";

export default function EventCard({ title, date, description, image }) {
  return (
    <motion.div
      className="relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl group cursor-pointer transition-all duration-500"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.03 }}
    >
      {/* Event Image */}
      <motion.img
        src={image}
        alt={title}
        className="h-64 w-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
        whileHover={{ scale: 1.05 }}
      />

      {/* Glass Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>

      {/* Glow Border on Hover */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#FFD700]/40 rounded-3xl transition-all duration-500"></div>

      {/* Event Info */}
      <div className="absolute bottom-0 p-6 text-left text-white">
        <motion.h3
          className="text-2xl font-bold mb-1 leading-tight"
          whileHover={{ x: 2 }}
        >
          {title}
        </motion.h3>
        <p className="text-sm text-white/70 mb-2">{date}</p>
        <p className="text-white/80 text-sm leading-snug max-w-md">
          {description}
        </p>

        {/* Accent Line */}
        <motion.div
          className="h-1 w-20 mt-4 rounded-full bg-gradient-to-r from-sky-400 via-[#FFD700] to-pink-500"
          initial={{ width: 0 }}
          whileInView={{ width: 80 }}
          transition={{ duration: 0.8 }}
        />
      </div>

      {/* Hover Glow Effect */}
      <motion.div
        className="absolute -inset-0.5 bg-gradient-to-r from-sky-400/10 via-[#FFD700]/10 to-pink-500/10 rounded-3xl opacity-0 group-hover:opacity-100 blur-md transition-all duration-700"
      ></motion.div>
    </motion.div>
  );
}
