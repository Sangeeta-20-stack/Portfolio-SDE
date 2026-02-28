import { projects, categories } from "../data/projects";
import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

export default function Projects() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="relative bg-black text-white py-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">

        {/* ===== Heading ===== */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-center
            bg-gradient-to-r from-lime-400 to-lime-300
            bg-clip-text text-transparent
            drop-shadow-[0_0_18px_rgba(57,255,20,0.45)]">
            Projects
          </h2>

          {/* glowing underline */}
          <div className="relative mt-4 h-[3px] w-40 rounded-full overflow-hidden">
            <div className="absolute inset-0 bg-white/10 rounded-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-lime-400 to-lime-300 animate-pulse" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-4 bg-lime-400/40 blur-xl rounded-full" />
          </div>
        </motion.div>

        {/* ===== Category Filter ===== */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`relative px-5 py-2.5 rounded-full text-sm font-medium
              transition duration-300 border backdrop-blur-xl
              ${
                active === cat
                  ? "bg-gradient-to-r from-lime-500 to-lime-400 text-black border-transparent shadow-[0_0_15px_rgba(57,255,20,0.35)]"
                  : "border-white/20 text-gray-300 hover:text-white hover:border-lime-400 hover:shadow-[0_0_12px_rgba(57,255,20,0.2)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ===== Project Cards ===== */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filtered.map((p, index) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="group relative rounded-2xl p-[1px]
              bg-gradient-to-r from-lime-500/40 via-lime-400/20 to-lime-500/40
              hover:from-lime-400 hover:to-lime-300 transition duration-300"
            >
              {/* glass card */}
              <div className="rounded-2xl bg-black/90 backdrop-blur-xl
              border border-white/10 overflow-hidden
              group-hover:shadow-[0_0_35px_rgba(57,255,20,0.25)]
              group-hover:scale-[1.02] transition duration-300 flex flex-col h-full">

                {/* ===== Image ===== */}
                <div className="relative overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-48 w-full object-cover
                    group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70" />
                </div>

                {/* ===== Content ===== */}
                <div className="p-6 flex flex-col flex-grow">

                  {/* Title */}
                  <h3 className="text-xl font-semibold mb-2
                  bg-gradient-to-r from-lime-400 to-lime-300
                  bg-clip-text text-transparent">
                    {p.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-300 mb-5 leading-relaxed flex-grow">
                    {p.description}
                  </p>

                  {/* ===== Tech Stack ===== */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {p.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2.5 py-1 rounded-full
                        bg-lime-400/10 text-lime-300 border border-lime-400/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* ===== Icon Links ===== */}
                  <div className="flex gap-3 mt-auto">

                    {/* Live Demo */}
                    {p.demoUrl && (
                      <a
                        href={p.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-lg
                        bg-gradient-to-r from-lime-400 to-lime-300
                        text-black shadow-[0_0_12px_rgba(57,255,20,0.35)]
                        hover:scale-105 hover:shadow-[0_0_18px_rgba(57,255,20,0.55)]
                        transition"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}

                    {/* GitHub */}
                    {p.githubUrl && (
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-lg
                        border border-white/20 text-gray-300
                        hover:text-black hover:border-lime-400
                        hover:shadow-[0_0_12px_rgba(57,255,20,0.25)]
                        transition"
                      >
                        <Github size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}