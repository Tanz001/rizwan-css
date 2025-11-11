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
    { name: "Contact", path: "/contact" },
    { name: "Announcements", path: "/announcements" },
  ];

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full z-50 bg-white/10 backdrop-blur-xl border-b border-white/20 shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Brand */}
        <Link
          to="/"
          className="text-2xl md:text-3xl font-extrabold tracking-wide bg-gradient-to-r from-[#FFD700] to-yellow-300 bg-clip-text text-transparent hover:scale-105 transition-transform"
        >
          CS Society
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 text-white/80 font-medium">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`relative hover:text-[#FFD700] transition-all ${
                location.pathname === link.path
                  ? "text-[#FFD700] font-semibold"
                  : ""
              }`}
            >
              {link.name}
              {location.pathname === link.path && (
                <motion.span
                  layoutId="underline"
                  className="absolute left-0 -bottom-1 w-full h-[2px] bg-gradient-to-r from-sky-400 to-[#FFD700] rounded-full"
                />
              )}
            </Link>
          ))}
        </div>

        {/* Register Button */}
        <div className="hidden md:block">
          <Link
            to="/register"
            className="px-5 py-2 rounded-full bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-semibold shadow-md hover:shadow-sky-500/40 hover:scale-105 transition-transform"
          >
            Register
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex flex-col justify-between h-6 w-7"
          >
            <span
              className={`block h-0.5 w-full bg-white transition-transform ${
                isOpen ? "rotate-45 translate-y-2" : "rotate-0"
              }`}
            ></span>
            <span
              className={`block h-0.5 w-full bg-white transition-opacity ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
            ></span>
            <span
              className={`block h-0.5 w-full bg-white transition-transform ${
                isOpen ? "-rotate-45 -translate-y-2" : "rotate-0"
              }`}
            ></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className={`md:hidden overflow-hidden bg-[#0a0f1a]/95 backdrop-blur-lg text-center border-t border-white/10`}
      >
        {links.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            onClick={() => setIsOpen(false)}
            className={`block py-3 text-white/80 hover:text-[#FFD700] transition ${
              location.pathname === link.path ? "text-[#FFD700]" : ""
            }`}
          >
            {link.name}
          </Link>
        ))}

        <Link
          to="/register"
          onClick={() => setIsOpen(false)}
          className="inline-block my-4 px-6 py-2 bg-gradient-to-r from-[#FFD700] to-[#ffb700] text-black font-semibold rounded-full shadow-lg hover:scale-105 transition-transform"
        >
          Register
        </Link>
      </motion.div>
    </motion.nav>
  );
}
