import { PERSONAL_INFO } from "../data/personal";
import { education } from "../data/education";
import { motion } from "framer-motion";
import Typewriter from "../components/Typewriter";
export default function About() {
  return (
    <section id="about" className="relative bg-black text-white py-28 overflow-hidden">

      {/* ===== Layered Neon Background ===== */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute w-[520px] h-[520px] rotate-45
            bg-gradient-to-r from-lime-400/15 via-lime-500/15 to-lime-400/15
            blur-3xl animate-spinSlow left-1/2 top-1/2
            -translate-x-1/2 -translate-y-1/2"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(57,255,20,0.06),transparent_65%)] animate-pulseNeon" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6">

        {/* ===== About Heading ===== */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col items-center"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-center tracking-tight
            bg-gradient-to-r from-lime-400 to-lime-300
            bg-clip-text text-transparent
            drop-shadow-[0_0_18px_rgba(57,255,20,0.45)]
            animate-pulseNeon"
          >
            About Me
          </h2>

          {/* Glowing underline */}
          <div className="relative mt-4 h-[3px] w-44 rounded-full overflow-hidden">
            <div className="absolute inset-0 bg-white/10 rounded-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-lime-400 via-lime-500 to-lime-400 animate-pulse" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-4 bg-lime-400/40 blur-xl rounded-full animate-pulseNeon" />
          </div>
        </motion.div>

        {/* ===== Bio Text with Typewriter + Cursor ===== */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
          className="space-y-5"
        >
          {PERSONAL_INFO.bio.map((para, i) => (
            <motion.p
              key={i}
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: { opacity: 1, y: 0 },
              }}
              className="text-center leading-relaxed max-w-2xl mx-auto
                bg-gradient-to-r from-gray-200 via-lime-200 to-lime-300
                bg-clip-text text-transparent
                text-[17px] md:text-[18px]
                drop-shadow-[0_0_6px_rgba(57,255,20,0.5)]"
            >
              <Typewriter text={para} speed={30} />
            </motion.p>
          ))}
        </motion.div>

        {/* ===== Education Heading ===== */}
        <div className="mt-24">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16 flex flex-col items-center"
          >
            <h3 className="text-4xl md:text-5xl font-extrabold text-center tracking-tight
              bg-gradient-to-r from-lime-400 to-lime-300
              bg-clip-text text-transparent
              drop-shadow-[0_0_18px_rgba(57,255,20,0.45)]
              animate-pulseNeon"
            >
              Education
            </h3>

            {/* Glowing underline */}
            <div className="relative mt-4 h-[3px] w-40 rounded-full overflow-hidden">
              <div className="absolute inset-0 bg-white/10 rounded-full" />
              <div className="absolute inset-0 bg-gradient-to-r from-lime-400 via-lime-500 to-lime-400 animate-pulse" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-4 bg-lime-400/40 blur-xl rounded-full animate-pulseNeon" />
            </div>
          </motion.div>

          {/* ===== Timeline (unchanged) ===== */}
          <div className="relative space-y-10">
            <div className="absolute left-3 top-0 bottom-0 w-[2px] bg-gradient-to-b from-lime-400 via-lime-500 to-lime-400 opacity-40 animate-pulse" />
            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="relative pl-10"
              >
                <div className="absolute left-[2px] top-3 w-4 h-4 rounded-full bg-lime-400 blur-[2px] animate-pulseNeon" />
                <div className="absolute left-[2px] top-3 w-3 h-3 rounded-full bg-lime-300 animate-pulse" />

                <div className="group relative rounded-2xl p-[1px]
                  bg-gradient-to-r from-lime-500/30 via-lime-500/20 to-lime-400/30
                  hover:from-lime-400 hover:to-lime-300 transition duration-300"
                >
                  <div className="rounded-2xl bg-black/90 backdrop-blur-xl
                    border border-white/5 p-6
                    group-hover:shadow-[0_0_30px_rgba(57,255,20,0.35)]
                    group-hover:-translate-y-1
                    transition-all duration-300"
                  >
                    <h4 className="text-xl font-semibold
                      bg-gradient-to-r from-lime-200 to-lime-300
                      bg-clip-text text-transparent
                      drop-shadow-[0_0_12px_rgba(57,255,20,0.5)]
                      group-hover:animate-pulseNeon"
                    >
                      {edu.degree}
                    </h4>
                    <p className="text-gray-400 mt-1">{edu.institute}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {edu.duration} • {edu.score}
                    </p>

                    <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-lime-400 to-lime-500
                      rounded-full opacity-70 group-hover:w-20 transition-all animate-pulseNeon" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}