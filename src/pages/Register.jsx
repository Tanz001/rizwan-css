import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: "Home", path: "/" },
    { name: "Events", path: "/events" },
    { name: "Team", path: "/team" },
    { name: "About", path: "/about" },
    { name: "Announcements", path: "/announcements" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 w-full z-50 bg-white/6 backdrop-blur-xl border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
        {/* Logo + brand */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/logo.jpg"
            alt="CS Society Logo"
            className="w-10 h-10 md:w-12 md:h-12 object-cover rounded-full border-2 border-white/20 shadow-lg"
          />
          <span className="hidden md:inline-block font-extrabold text-lg md:text-xl bg-clip-text text-transparent bg-gradient-to-r from-[#FFD700] to-yellow-300">
            CS Society
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8 text-white/85 font-medium">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`relative hover:text-[#FFD700] transition ${
                location.pathname === link.path ? "text-[#FFD700] font-semibold" : ""
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Register CTA */}
        <div className="hidden md:block">
          <Link
            to="/register"
            className="px-4 py-2 rounded-full bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-medium shadow-md hover:scale-105 transition"
          >
            Register
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-md bg-white/6"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-6 relative">
              <span className={`block h-0.5 w-full bg-white transition ${isOpen ? "rotate-45 translate-y-1.5" : ""}`} />
              <span className={`block h-0.5 w-full bg-white my-1 transition ${isOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-full bg-white transition ${isOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden bg-[#071226]/95 backdrop-blur-lg ${isOpen ? "block" : "hidden"}`}>
        <div className="flex flex-col items-center py-4 space-y-2">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="py-2 text-white/85 hover:text-[#FFD700] w-full text-center"
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/register"
            onClick={() => setIsOpen(false)}
            className="mt-2 inline-block px-6 py-2 rounded-full bg-gradient-to-r from-[#FFD700] to-[#ffb700] text-black font-semibold shadow-md"
          >
            Register
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
