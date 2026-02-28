import { experiences } from "../data/experience";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative bg-black text-white py-24 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col items-center"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-center tracking-tight
            bg-gradient-to-r from-lime-400 to-lime-300
            bg-clip-text text-transparent
            drop-shadow-[0_0_18px_rgba(57,255,20,0.45)]
            animate-pulseNeon"
          >
            Experience
          </h2>

          {/* Glowing underline */}
          <div className="relative mt-4 h-[3px] w-40 rounded-full overflow-hidden">
            <div className="absolute inset-0 bg-white/10 rounded-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-lime-400 to-lime-300 animate-pulse" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-4 bg-lime-400/40 blur-xl rounded-full animate-pulseNeon" />
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative space-y-10">
          {/* Vertical neon line */}
          <div className="absolute left-3 top-0 bottom-0 w-[2px] bg-gradient-to-b from-lime-400 via-lime-500 to-lime-400 opacity-40 animate-pulse" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="relative pl-10"
            >
              {/* Neon Dot */}
              <div className="absolute left-[2px] top-3 w-4 h-4 rounded-full bg-lime-400 blur-[2px] animate-pulseNeon" />
              <div className="absolute left-[2px] top-3 w-3 h-3 rounded-full bg-lime-300 animate-pulse" />

              {/* Glass Card */}
              <div className="group relative rounded-2xl p-[1px]
                bg-gradient-to-r from-lime-500/30 via-lime-400/20 to-lime-500/30
                hover:from-lime-400 hover:to-lime-300 transition duration-300"
              >
                <div className="rounded-2xl bg-black/90 backdrop-blur-xl
                  border border-white/10 p-6
                  group-hover:shadow-[0_0_30px_rgba(57,255,20,0.25)]
                  group-hover:-translate-y-1
                  transition-all duration-300 relative"
                >
                  {/* Title + link */}
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-semibold
                      bg-gradient-to-r from-lime-400 to-lime-300
                      bg-clip-text text-transparent
                      drop-shadow-[0_0_12px_rgba(57,255,20,0.45)]
                      group-hover:animate-pulseNeon"
                    >
                      {exp.title}
                    </h3>

                    {exp.link && (
                      <a
                        href={exp.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg border border-lime-400/30
                          text-lime-300 hover:text-lime-200
                          hover:border-lime-300
                          hover:shadow-[0_0_12px_rgba(57,255,20,0.35)]
                          transition"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>

                  {/* Organization + Year */}
                  <p className="text-gray-400 mt-1">{exp.organization} • {exp.year}</p>

                  {/* Bottom glow line */}
                  <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-lime-400 to-lime-300
                    rounded-full opacity-70 group-hover:w-20 transition-all animate-pulseNeon" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}