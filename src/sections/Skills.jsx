import { skills } from "../data/skills";
import { motion } from "framer-motion";

export default function Skills() {
  return (
    <section id="skills" className="relative bg-black text-white py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">

        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col items-center"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-center
                         bg-gradient-to-r from-lime-400 to-lime-300
                         bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(57,255,20,0.5)]">
            Skills & Technologies
          </h2>

          {/* Clean glowing underline */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: 144, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-4 h-[3px] w-36 rounded-full
                       bg-gradient-to-r from-lime-400 to-lime-300 opacity-80"
          />
        </motion.div>

        {/* Skill Categories */}
        <div className="space-y-16">
          {Object.entries(skills).map(([category, items], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              {/* Category Title */}
              <div className="flex flex-col items-center mb-10">
                <h3 className="text-2xl font-semibold
                               bg-gradient-to-r from-lime-400 to-lime-300
                               bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(57,255,20,0.5)]">
                  {category}
                </h3>

                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  whileInView={{ width: 80, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="mt-2 h-[2px] rounded-full
                             bg-gradient-to-r from-lime-400 to-lime-300"
                />
              </div>

              {/* Skills Grid */}
              <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7">
                {items.map((skill, i) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={skill.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05, duration: 0.35 }}
                      whileHover={{ y: -5, scale: 1.02 }}
                      className="group relative rounded-2xl p-[1px]
                                 bg-gradient-to-r from-lime-500/20 via-lime-400/10 to-lime-500/20
                                 transition duration-300"
                    >
                      {/* Card */}
                      <div className="rounded-2xl bg-black/90 backdrop-blur-xl
                                      border border-lime-400/20 p-6 h-full
                                      group-hover:border-lime-400/40
                                      group-hover:shadow-[0_0_25px_rgba(57,255,20,0.25)]
                                      transition duration-300 flex flex-col">
                        <Icon className="text-4xl text-lime-400 mb-4
                                         group-hover:scale-110 transition duration-300" />
                        <h4 className="font-semibold text-lg">{skill.name}</h4>
                        <p className="text-sm text-gray-400 mt-1">
                          {skill.level} • {skill.experience}
                        </p>
                        {/* Bottom accent */}
                        <div className="mt-4 h-[2px] w-8
                                        bg-gradient-to-r from-lime-400 to-lime-300
                                        rounded-full opacity-70
                                        group-hover:w-14 transition-all duration-300" />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}