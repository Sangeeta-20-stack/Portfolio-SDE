import { SOCIAL_LINKS } from "../data/social";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-bg text-text py-24 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col items-center"
        >
          <h2
            className="text-4xl md:text-5xl font-extrabold
            bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400
            bg-clip-text text-transparent
            drop-shadow-[0_0_18px_rgba(0,255,255,0.45)]"
          >
            Contact Me
          </h2>

          {/* glowing underline */}
          <div className="relative mt-4 h-[3px] w-40 rounded-full overflow-hidden">
            <div className="absolute inset-0 bg-white/10 rounded-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 animate-pulse" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-4 bg-cyan-400/40 blur-xl rounded-full" />
          </div>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-gray-400 mb-12 max-w-xl mx-auto"
        >
          Feel free to reach out for collaborations, internships, or exciting opportunities.
        </motion.p>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 gap-8">

          {[
            {
              title: "Email",
              value: "kundusangeeta077@gmail.com",
              link: "mailto:kundusangeeta077@gmail.com",
              icon: FaEnvelope,
            },
            {
              title: "Phone",
              value: "+91 9123662813",
              link: "tel:9123662813",
              icon: FaPhone,
            },
            {
              title: "GitHub",
              value: SOCIAL_LINKS.github,
              link: SOCIAL_LINKS.github,
              icon: FaGithub,
            },
            {
              title: "LinkedIn",
              value: SOCIAL_LINKS.linkedin,
              link: SOCIAL_LINKS.linkedin,
              icon: FaLinkedin,
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.a
                key={item.title}
                href={item.link}
                target="_blank"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group relative rounded-2xl p-[1px]
                bg-gradient-to-r from-cyan-500/30 via-blue-500/20 to-purple-500/30
                hover:from-cyan-400 hover:to-purple-400 transition duration-300"
              >
                <div
                  className="rounded-2xl bg-surface/90 backdrop-blur-xl
                  border border-white/5 p-6
                  flex flex-col items-center gap-3
                  group-hover:shadow-[0_0_30px_rgba(0,255,255,0.25)]
                  transition duration-300"
                >
                  <Icon className="text-3xl text-cyan-300 group-hover:scale-110 transition" />

                  <h3 className="text-lg font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-400 break-all group-hover:text-cyan-300 transition">
                    {item.value}
                  </p>

                  {/* subtle glow line */}
                  <div className="h-[2px] w-10 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-70 group-hover:w-20 transition-all" />
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
