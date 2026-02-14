import { PERSONAL_INFO } from "../data/personal";

export default function Resume() {
  return (
    <section className="bg-bg text-text py-20 text-center">
      <h2 className="text-3xl font-bold mb-6">Resume</h2>

      <a
        href={PERSONAL_INFO.resume}
        download
        className="px-8 py-3 bg-primary rounded-lg text-white hover:bg-blue-600 shadow-neon transition"
      >
        Download Resume
      </a>
    </section>
  );
}
