import { experiences } from "../data/experience";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative bg-bg text-text py-24 overflow-hidden"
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
            bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400
            bg-clip-text text-transparent
            drop-shadow-[0_0_18px_rgba(0,255,255,0.45)]">
            Experience
          </h2>

          <div className="relative mt-4 h-[3px] w-40 rounded-full overflow-hidden">
            <div className="absolute inset-0 bg-white/10 rounded-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 animate-pulse" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-4 bg-cyan-400/40 blur-xl rounded-full" />
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative space-y-10">
          <div className="absolute left-3 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-400 via-blue-500 to-purple-500 opacity-40" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="relative pl-10"
            >
              {/* dot */}
              <div className="absolute left-[2px] top-3 w-4 h-4 rounded-full bg-cyan-400 blur-[2px]" />
              <div className="absolute left-[2px] top-3 w-3 h-3 rounded-full bg-cyan-300" />

              {/* Card */}
              <div className="group relative rounded-2xl p-[1px]
                bg-gradient-to-r from-cyan-500/30 via-blue-500/20 to-purple-500/30
                hover:from-cyan-400 hover:to-purple-400 transition duration-300"
              >
                <div className="rounded-2xl bg-surface/90 backdrop-blur-xl
                  border border-white/5 p-6
                  group-hover:shadow-[0_0_30px_rgba(0,255,255,0.25)]
                  transition duration-300 relative"
                >
                  {/* Title + link icon */}
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-semibold
                      bg-gradient-to-r from-cyan-200 to-blue-300
                      bg-clip-text text-transparent">
                      {exp.title}
                    </h3>

                    {exp.link && (
                      <a
                        href={exp.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg border border-cyan-400/30
                        text-cyan-300 hover:text-cyan-200
                        hover:border-cyan-300
                        hover:shadow-[0_0_12px_rgba(0,255,255,0.35)]
                        transition"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>

                  {/* Org + Year */}
                  <p className="text-gray-400 mt-1">
                    {exp.organization} • {exp.year}
                  </p>

                  {/* bottom glow */}
                  <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-cyan-400 to-blue-500
                    rounded-full opacity-70 group-hover:w-20 transition-all" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
