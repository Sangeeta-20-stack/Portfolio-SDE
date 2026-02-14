import { PERSONAL_INFO } from "../data/personal";
import { education } from "../data/education";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-bg text-text py-28 overflow-hidden"
    >
      {/* layered neon background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute w-[520px] h-[520px] rotate-45
          bg-gradient-to-r from-cyan-500/15 via-blue-500/15 to-purple-500/15
          blur-3xl animate-pulse left-1/2 top-1/2
          -translate-x-1/2 -translate-y-1/2"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,255,0.06),transparent_65%)]" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6">

        {/* About Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col items-center"
        >
          <h2
            className="text-4xl md:text-5xl font-extrabold text-center
            tracking-tight
            bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400
            bg-clip-text text-transparent
            drop-shadow-[0_0_18px_rgba(0,255,255,0.45)]"
          >
            About Me
          </h2>

          <div className="relative mt-4 h-[3px] w-44 rounded-full overflow-hidden">
            <div className="absolute inset-0 bg-white/10 rounded-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 animate-pulse" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-4 bg-cyan-400/40 blur-xl rounded-full" />
          </div>
        </motion.div>

        {/* Bio */}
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
              className="text-center leading-relaxed
              max-w-2xl mx-auto
              bg-gradient-to-r from-gray-200 via-cyan-200 to-blue-200
              bg-clip-text text-transparent
              text-[17px] md:text-[18px]"
            >
              {para}
            </motion.p>
          ))}
        </motion.div>

        {/* Education Section — timeline style like Experience */}
        <div className="mt-24">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16 flex flex-col items-center"
          >
            <h3
              className="text-4xl md:text-5xl font-extrabold text-center
              tracking-tight
              bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400
              bg-clip-text text-transparent
              drop-shadow-[0_0_18px_rgba(0,255,255,0.45)]"
            >
              Education
            </h3>

            <div className="relative mt-4 h-[3px] w-40 rounded-full overflow-hidden">
              <div className="absolute inset-0 bg-white/10 rounded-full" />
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 animate-pulse" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-4 bg-cyan-400/40 blur-xl rounded-full" />
            </div>
          </motion.div>

          {/* Timeline */}
          <div className="relative space-y-10">
            {/* vertical glowing line */}
            <div className="absolute left-3 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-400 via-blue-500 to-purple-500 opacity-40" />

            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="relative pl-10"
              >
                {/* glowing dot */}
                <div className="absolute left-[2px] top-3 w-4 h-4 rounded-full bg-cyan-400 blur-[2px]" />
                <div className="absolute left-[2px] top-3 w-3 h-3 rounded-full bg-cyan-300" />

                {/* Card */}
                <div
                  className="group relative rounded-2xl p-[1px]
                  bg-gradient-to-r from-cyan-500/30 via-blue-500/20 to-purple-500/30
                  hover:from-cyan-400 hover:to-purple-400 transition duration-300"
                >
                  <div
                    className="rounded-2xl bg-surface/90 backdrop-blur-xl
                    border border-white/5 p-6
                    group-hover:shadow-[0_0_30px_rgba(0,255,255,0.25)]
                    transition duration-300"
                  >
                    {/* Degree */}
                    <h4
                      className="text-xl font-semibold
                      bg-gradient-to-r from-cyan-200 to-blue-300
                      bg-clip-text text-transparent"
                    >
                      {edu.degree}
                    </h4>

                    {/* Institute */}
                    <p className="text-gray-400 mt-1">{edu.institute}</p>

                    {/* Duration + Score */}
                    <p className="text-sm text-gray-500 mt-1">
                      {edu.duration} • {edu.score}
                    </p>

                    {/* bottom glow */}
                    <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-70 group-hover:w-20 transition-all" />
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
