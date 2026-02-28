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
      className={`fixed top-0 w-full z-50 transition-all duration-500 backdrop-blur-xl border-b border-white/10
        ${scrolled ? "bg-black/95 shadow-[0_0_25px_rgba(57,255,20,0.3)]" : "bg-black/90"}`}
    >
      {/* Neon Top Line Animation */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-lime-400 via-lime-500 to-lime-400 animate-[neonFlow_4s_linear_infinite]" />

      <div className="max-w-7xl mx-auto px-6 py-5 md:py-6 flex items-center justify-between">

        {/* Logo */}
        <h1
          className="text-xl md:text-2xl font-heading font-extrabold tracking-wide text-lime-400
            hover:text-white hover:drop-shadow-[0_0_20px_rgba(57,255,20,0.9)]
            transition duration-300 cursor-pointer"
        >
          {PERSONAL_INFO.name}
        </h1>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="relative font-medium text-lime-400 transition duration-300 group"
            >
              <span className="group-hover:text-white group-hover:drop-shadow-[0_0_15px_rgba(57,255,20,0.9)] transition duration-300">
                {l.name}
              </span>
              <span
                className="absolute left-0 -bottom-1 h-[2px] w-0 bg-lime-400 shadow-[0_0_15px_rgba(57,255,20,0.9)] transition-all duration-500 group-hover:w-full"
              />
            </a>
          ))}

          {/* Social Icons */}
          <div className="flex items-center gap-6 ml-4">
            {[{ icon: FaGithub, link: SOCIAL_LINKS.github }, { icon: FaLinkedin, link: SOCIAL_LINKS.linkedin }].map((s, i) => {
              const Icon = s.icon;
              return (
                <a
                  key={i}
                  href={s.link}
                  target="_blank"
                  className="text-lime-400 hover:text-white hover:scale-125 transition duration-300
                    hover:drop-shadow-[0_0_20px_rgba(57,255,20,0.9)] animate-[neonPulse_3s_ease-in-out_infinite]"
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-lime-400 hover:text-white hover:drop-shadow-[0_0_15px_rgba(57,255,20,0.9)] transition duration-300"
        >
          {open ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500
          ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="bg-black/95 backdrop-blur-xl border-t border-lime-400/20 px-6 py-6 space-y-6">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className="block text-lime-400 font-medium hover:text-white hover:translate-x-3
                hover:drop-shadow-[0_0_15px_rgba(57,255,20,0.9)] transition duration-300"
            >
              {l.name}
            </a>
          ))}
          <div className="flex gap-6 pt-3">
            <a href={SOCIAL_LINKS.github} target="_blank" className="text-lime-400 hover:text-white transition">
              <FaGithub size={22} />
            </a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" className="text-lime-400 hover:text-white transition">
              <FaLinkedin size={22} />
            </a>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes neonFlow {
            0% { background-position: 0% }
            100% { background-position: 200% }
          }
          @keyframes neonPulse {
            0%,100% { filter: drop-shadow(0 0 10px rgba(57,255,20,0.7)); }
            50% { filter: drop-shadow(0 0 22px rgba(57,255,20,1)); }
          }
        `}
      </style>
    </nav>
  );
}