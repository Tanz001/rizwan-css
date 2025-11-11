import React from "react";
import { motion } from "framer-motion";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative mt-20 bg-gradient-to-b from-[#001a33]/70 via-[#002244]/60 to-[#0a0f1a]/90 backdrop-blur-xl border-t border-white/10 text-center py-10"
    >
      {/* Glowing gradient accent line */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-sky-400 via-[#FFD700] to-pink-400 blur-[1px] opacity-70"></div>

      <div className="max-w-6xl mx-auto flex flex-col items-center text-white/70 space-y-4">
        <p className="text-sm md:text-base">
          &copy; {year} <span className="text-[#FFD700] font-medium">Computer Science Society</span>, GCU Lahore. All Rights Reserved.
        </p>

        <div className="flex gap-6 mt-3">
          {[
            { name: "Instagram", link: "#", color: "from-pink-500 to-orange-400" },
            { name: "Twitter", link: "#", color: "from-sky-500 to-blue-400" },
            { name: "LinkedIn", link: "#", color: "from-blue-600 to-cyan-500" },
          ].map((social, index) => (
            <a
              key={index}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-4 py-2 rounded-full bg-gradient-to-r ${social.color} text-white text-sm font-medium shadow-md hover:shadow-lg hover:scale-105 transition-transform`}
            >
              {social.name}
            </a>
          ))}
        </div>

        <p className="text-xs text-white/40 mt-4">
          Built with ❤️ using React & TailwindCSS
        </p>
      </div>
    </motion.footer>
  );
}
