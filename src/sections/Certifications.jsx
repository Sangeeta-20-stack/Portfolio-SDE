import { certifications } from "../data/certifications";
import { motion } from "framer-motion";

export default function Certifications() {
  return (
    <section
      id="certifications"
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
            Certifications
          </h2>

          <div className="relative mt-4 h-[3px] w-40 rounded-full overflow-hidden">
            <div className="absolute inset-0 bg-white/10 rounded-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 animate-pulse" />
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative rounded-2xl p-[1px]
              bg-gradient-to-r from-cyan-500/30 via-blue-500/20 to-purple-500/30
              hover:from-cyan-400 hover:to-purple-400 transition duration-300"
            >
              <div className="rounded-2xl bg-surface/90 backdrop-blur-xl
                border border-white/5 p-6
                group-hover:shadow-[0_0_30px_rgba(0,255,255,0.25)]
                transition duration-300">

                {/* Title */}
                <h3 className="text-lg font-semibold
                  bg-gradient-to-r from-cyan-200 to-blue-300
                  bg-clip-text text-transparent">
                  {cert.title}
                </h3>

                {/* Issuer */}
                <p className="text-gray-300 mt-1">{cert.issuer}</p>

                {/* Year */}
                <span className="inline-block mt-3 px-3 py-1 text-xs rounded-full
                  bg-purple-500/10 text-purple-300 border border-purple-400/20">
                  {cert.year}
                </span>

                {/* Show Credential Button */}
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-5 text-sm font-medium
                    text-cyan-300 hover:text-cyan-200
                    border border-cyan-400/30 hover:border-cyan-300
                    px-4 py-2 rounded-lg
                    hover:shadow-[0_0_12px_rgba(0,255,255,0.35)]
                    transition"
                  >
                    Show Credential →
                  </a>
                )}

                {/* Bottom glow line */}
                <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-cyan-400 to-blue-500
                  rounded-full opacity-70 group-hover:w-20 transition-all" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
