import { motion } from "framer-motion";

export default function SectionWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, filter: "drop-shadow(0 0 0 #39FF14)" }}
      whileInView={{ 
        opacity: 1, 
        y: 0, 
        filter: "drop-shadow(0 0 12px #39FF14)" 
      }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      {children}
    </motion.div>
  );
}