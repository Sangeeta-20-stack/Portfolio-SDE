import { certifications } from "../data/certifications";
import { motion } from "framer-motion";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative bg-black text-white py-24 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6">

        {/* ===== Heading ===== */}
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
            Certifications
          </h2>

          {/* Glowing underline */}
          <div className="relative mt-4 h-[3px] w-40 rounded-full overflow-hidden">
            <div className="absolute inset-0 bg-white/10 rounded-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-lime-400 to-lime-300 animate-pulse" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-4 bg-lime-400/40 blur-xl rounded-full animate-pulseNeon" />
          </div>
        </motion.div>

        {/* ===== Certification Cards ===== */}
        <div className="grid md:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative rounded-2xl p-[1px]
                bg-gradient-to-r from-lime-500/30 via-lime-400/20 to-lime-500/30
                hover:from-lime-400 hover:to-lime-300 transition duration-300"
            >
              <div className="rounded-2xl bg-black/90 backdrop-blur-xl
                border border-white/10 p-6
                group-hover:shadow-[0_0_30px_rgba(57,255,20,0.35)]
                group-hover:-translate-y-1
                transition-all duration-300">

                {/* Title with neon effect */}
                <h3 className="text-lg font-semibold
                  bg-gradient-to-r from-lime-200 to-lime-300
                  bg-clip-text text-transparent
                  drop-shadow-[0_0_12px_rgba(57,255,20,0.5)]
                  group-hover:animate-pulseNeon"
                >
                  {cert.title}
                </h3>

                {/* Issuer */}
                <p className="text-gray-300 mt-1">{cert.issuer}</p>

                {/* Year Badge */}
                <span className="inline-block mt-3 px-3 py-1 text-xs rounded-full
                  bg-lime-500/10 text-lime-300 border border-lime-400/20
                  animate-pulseNeon">
                  {cert.year}
                </span>

                {/* Credential Button */}
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-5 text-sm font-medium
                      text-lime-300 hover:text-lime-200
                      border border-lime-400/30 hover:border-lime-300
                      px-4 py-2 rounded-lg
                      hover:shadow-[0_0_12px_rgba(57,255,20,0.35)]
                      transition"
                  >
                    Show Credential →
                  </a>
                )}

                {/* Bottom Glow Line */}
                <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-lime-400 to-lime-300
                  rounded-full opacity-70 group-hover:w-20 transition-all animate-pulseNeon" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}