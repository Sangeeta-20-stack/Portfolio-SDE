import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Certifications from "./sections/Certifications";
//import Resume from "./sections/Resume";
import Contact from "./sections/Contact";
import Navbar from "./components/Navbar";
export default function App() {
  return (
    <div className="bg-bg text-text">
      <Navbar />

      <main className="pt-20">
        <Hero />
        <About />
        <Skills/>
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
       
      </main>
    </div>
  );
}

