import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiReact,
  SiRedux,
  SiNodedotjs,
  SiTailwindcss,
  SiMongodb,
  SiFigma,
  SiTensorflow,
  SiPytorch,
  SiMysql
} from "react-icons/si";

import { FiCpu, FiTool, FiBarChart2, FiActivity } from "react-icons/fi";

export const skills = {
  "Programming Languages": [
    { id: 1, name: "JavaScript", icon: SiJavascript, level: "Expert", experience: "3+ years" },
    { id: 2, name: "TypeScript", icon: SiTypescript, level: "Advanced", experience: "1.5+ years" },
    { id: 3, name: "Python", icon: SiPython, level: "Advanced", experience: "2+ years" },
    { id: 4, name: "Java", icon: FiCpu, level: "Intermediate", experience: "2+ years" },
    { id: 5, name: "C", icon: FiCpu, level: "Intermediate", experience: "1.5+ years" },
  ],
  "Full Stack Development": [
    { id: 6, name: "React.js", icon: SiReact, level: "Expert", experience: "2+ years" },
    { id: 7, name: "Redux", icon: SiRedux, level: "Advanced", experience: "1+ years" },
    { id: 8, name: "Node.js", icon: SiNodedotjs, level: "Advanced", experience: "2+ years" },
    { id: 9, name: "Tailwind CSS", icon: SiTailwindcss, level: "Advanced", experience: "1.5+ years" },
    { id: 10, name: "Responsive Design", icon: FiActivity, level: "Advanced", experience: "2+ years" },
  ],
  "Databases & Tools": [
    { id: 11, name: "MongoDB", icon: SiMongodb, level: "Intermediate", experience: "1.5+ years" },
    { id: 12, name: "Git & GitHub", icon: FiTool, level: "Advanced", experience: "2+ years" },
     { id: 13, name: "MySQL (SQL)", icon: SiMysql, level: "Intermediate", experience: "1+ years" },
    { id: 14, name: "Figma", icon: SiFigma, level: "Intermediate", experience: "1+ years" },
  ],
  "Machine Learning & Data Science": [
    { id: 15, name: "Pandas & NumPy", icon: FiBarChart2, level: "Advanced", experience: "2+ years" },
    { id: 16, name: "Matplotlib & Seaborn", icon: FiBarChart2, level: "Advanced", experience: "2+ years" },
    { id: 17, name: "Machine Learning", icon: FiActivity, level: "Intermediate", experience: "1+ years" },
    { id: 18, name: "Scikit-Learn", icon: FiTool, level: "Intermediate", experience: "1+ years" },
    { id: 19, name: "TensorFlow / PyTorch", icon: SiTensorflow, level: "Beginner", experience: "0.5+ years" },
  ],
};
