import { PERSONAL_INFO } from "../data/personal";
import { SOCIAL_LINKS } from "../data/social";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { motion } from "framer-motion";
import Typewriter from "../components/Typewriter"; // Correct import

export default function Hero() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center bg-black text-white pt-24 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-[600px] h-[600px] rotate-45
            bg-gradient-to-r from-lime-500/20 via-lime-400/20 to-lime-500/20
            blur-3xl animate-pulse"
        />
      </div>

      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(57,255,20,0.08),transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT TEXT */}
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight"
          >
            Hi, I'm{" "}
            <span
              className="bg-gradient-to-r from-lime-400 to-lime-300
              bg-clip-text text-transparent
              drop-shadow-[0_0_12px_rgba(57,255,20,0.7)]"
            >
              {PERSONAL_INFO.name}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-4 text-lg sm:text-xl text-lime-400
            drop-shadow-[0_0_8px_rgba(57,255,20,0.6)]"
          >
            {PERSONAL_INFO.title}
          </motion.p>

          {/* Typewriter tagline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-6 text-gray-400 max-w-lg leading-relaxed text-[17px] sm:text-[18px]"
          >
            <Typewriter text={PERSONAL_INFO.tagline} speed={50} />
          </motion.div>

          {/* BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            {/* GitHub */}
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl
                bg-black border border-lime-400/40
                hover:border-lime-400
                hover:shadow-[0_0_15px_rgba(57,255,20,0.5)]
                transition duration-300"
            >
              <FaGithub /> GitHub
            </a>

            {/* LinkedIn */}
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl
                text-black font-semibold
                bg-gradient-to-r from-lime-400 to-lime-300
                hover:scale-105
                hover:shadow-[0_0_18px_rgba(57,255,20,0.7)]
                transition duration-300"
            >
              <FaLinkedin /> LinkedIn
            </a>

            {/* LeetCode */}
            <a
              href={SOCIAL_LINKS.leetcode}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl
                bg-black border border-lime-400/40
                hover:border-yellow-400
                hover:shadow-[0_0_15px_rgba(255,215,0,0.5)]
                transition duration-300"
            >
              <SiLeetcode className="text-yellow-400" /> LeetCode
            </a>

            {/* Resume */}
            <a
              href={PERSONAL_INFO.resume}
              download
              className="flex items-center gap-2 px-6 py-3 rounded-xl
                border border-lime-400/40
                text-lime-400
                hover:bg-lime-400 hover:text-black
                hover:shadow-[0_0_20px_rgba(57,255,20,0.8)]
                transition duration-300"
            >
              <FaDownload /> Resume
            </a>
          </motion.div>
        </div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9 }}
          className="flex justify-center"
        >
          <div className="relative">
            {/* rotating border */}
            <div
              className="absolute inset-0 rounded-full
                bg-[conic-gradient(from_0deg, lime-400, lime-500, lime-400)]
                blur-md opacity-70 animate-[spin_6s_linear_infinite]"
            />

            {/* glow */}
            <div className="absolute inset-0 rounded-full bg-lime-400/20 blur-2xl animate-pulse" />

            {/* image */}
            <div className="relative p-[4px] rounded-full bg-black">
              <img
                src={PERSONAL_INFO.image}
                alt="profile"
                className="w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72
                  object-cover rounded-full border border-lime-400/40"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}