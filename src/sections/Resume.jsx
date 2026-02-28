import { PERSONAL_INFO } from "../data/personal";

export default function Resume() {
  return (
    <section className="bg-black text-white py-20 text-center">
      <h2 className="text-3xl font-bold mb-6
        bg-gradient-to-r from-lime-400 to-lime-300
        bg-clip-text text-transparent
        drop-shadow-[0_0_18px_rgba(57,255,20,0.6)]"
      >
        Resume
      </h2>

      <a
        href={PERSONAL_INFO.resume}
        download
        className="px-8 py-3 bg-gradient-to-r from-lime-500 to-lime-400
          rounded-lg text-black font-semibold
          hover:from-lime-400 hover:to-lime-300
          shadow-[0_0_15px_rgba(57,255,20,0.6)]
          transition-all duration-300"
      >
        Download Resume
      </a>
    </section>
  );
}