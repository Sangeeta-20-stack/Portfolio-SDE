import project1Img from "../assets/project1.png";
import project2Img from "../assets/project2.png";
import project3Img from "../assets/project3.png";
import project4Img from "../assets/project4.png";
import project5Img from "../assets/project5.png";

export const projects = [
  {
    id: 1,
    title: "PrepMindAI",
    description: "AI-powered interview preparation platform with OpenAI-generated questions, mock interviews, progress tracking, and personalized practice workflows.",
    image: project1Img,
    category: "Full Stack",
    technologies: ["MongoDB", "Express.js", "React", "Node.js", "OpenAI API"],
    demoUrl: "https://prepmind-ai-3.onrender.com/",
    githubUrl: "https://github.com/Sangeeta-20-stack/PrepMind-AI",
  },
  {
    id: 2,
    title: "ShieldShare",
    description: "Secure encrypted file-sharing application with user authentication, access control, and safe file transfer using the MERN stack.",
    image: project2Img,
    category: "Backend",
    technologies: ["MongoDB", "Express.js", "React", "Node.js", "Encryption"],
    demoUrl: "https://shieldshare-3sdk.onrender.com/",
    githubUrl: "https://github.com/Sangeeta-20-stack/ShieldShare",
  },
  {
    id: 3,
    title: "HerbVerse",
    description: "Virtual herbal garden platform featuring interactive 3D plant models using GLB files, Three.js, and MERN for an immersive learning experience.",
    image: project3Img,
    category: "Full Stack",
    technologies: ["MongoDB", "Express.js", "React", "Node.js", "Three.js", "GLB Models"],
    demoUrl: "https://herbverse.onrender.com/",
    githubUrl: "https://github.com/Sangeeta-20-stack/HerbVerse",
  },
  {
    id: 4,
    title: "CV Spark",
    description: "Smart resume builder with ATS score analysis, customizable color themes, real-time preview, and export functionality.",
    image: project4Img,
    category: "Full Stack",
    technologies: ["MongoDB", "Express.js", "React", "Node.js"],
    demoUrl: "https://cvspark-236p.onrender.com/",
    githubUrl: "https://github.com/Sangeeta-20-stack/ResumeBuilder",
  },
  {
    id: 5,
    title: "FlowViz",
    description: "Interactive algorithm visualizer that helps users understand data structures and algorithms through step-by-step animations.",
    image: project5Img,
    category: "Frontend",
    technologies: ["React"],
    demoUrl: "https://flow-viz.vercel.app/",
    githubUrl: "https://github.com/Sangeeta-20-stack/FlowViz",
  },
];

export const categories = ["All", "Full Stack", "Frontend", "Backend"];
