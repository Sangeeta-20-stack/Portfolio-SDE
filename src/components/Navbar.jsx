import { useState, useEffect } from "react";
import { FaGithub, FaLinkedin, FaBars, FaTimes } from "react-icons/fa";
import { PERSONAL_INFO } from "../data/personal";
import { SOCIAL_LINKS } from "../data/social";

const links = [
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Experience", id: "experience" },
  { name: "Contact", id: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300
      backdrop-blur-xl border-b border-border
      ${scrolled ? "bg-bg/95 shadow-[0_0_25px_rgba(0,255,255,0.25)]" : "bg-bg/70"}`}
    >
      {/* Increased height here */}
      <div className="max-w-7xl mx-auto px-6 py-5 md:py-6 flex items-center justify-between">

        {/* Catchy animated logo */}
        <h1 className="text-xl md:text-2xl font-extrabold tracking-wide
        bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500
        bg-clip-text text-transparent
        hover:scale-110 hover:drop-shadow-[0_0_12px_rgba(0,255,255,0.7)]
        transition duration-300 cursor-pointer">
          {PERSONAL_INFO.name}
        </h1>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">

          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="relative font-medium
              text-cyan-300 hover:text-white
              transition duration-300 group
              hover:drop-shadow-[0_0_8px_rgba(0,255,255,0.8)]
              hover:-translate-y-[2px]"
            >
              {l.name}

              {/* glowing underline */}
              <span
                className="absolute left-0 -bottom-1 h-[2px] w-0
                bg-gradient-to-r from-cyan-400 to-blue-500
                transition-all duration-300 group-hover:w-full"
              />
            </a>
          ))}

          {/* Social Icons */}
          <div className="flex items-center gap-5 ml-4">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              className="text-cyan-300 hover:text-white
              hover:scale-125 hover:drop-shadow-[0_0_10px_rgba(0,255,255,0.8)]
              transition duration-300"
            >
              <FaGithub size={19} />
            </a>

            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              className="text-cyan-300 hover:text-white
              hover:scale-125 hover:drop-shadow-[0_0_10px_rgba(0,255,255,0.8)]
              transition duration-300"
            >
              <FaLinkedin size={19} />
            </a>
          </div>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-cyan-300 hover:text-white
          hover:scale-110 transition duration-300"
        >
          {open ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500
        ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="bg-surface/95 backdrop-blur-xl border-t border-border px-6 py-6 space-y-6">

          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className="block text-cyan-300 font-medium
              hover:text-white hover:translate-x-3
              hover:drop-shadow-[0_0_8px_rgba(0,255,255,0.8)]
              transition duration-300"
            >
              {l.name}
            </a>
          ))}

          <div className="flex gap-6 pt-3 text-cyan-300">
            <a href={SOCIAL_LINKS.github} target="_blank" className="hover:text-white hover:scale-125 transition">
              <FaGithub size={22} />
            </a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" className="hover:text-white hover:scale-125 transition">
              <FaLinkedin size={22} />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
