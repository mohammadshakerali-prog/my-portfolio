import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaNodeJs,
  FaProjectDiagram,
  FaMobileAlt,
  FaRobot,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiCanva,
  SiAdobephotoshop,
  SiFigma,
  SiMongodb,
  SiExpress,
} from "react-icons/si";

const skillCategories = [
  {
    category: "Front-End Development",
    skills: [
      { name: "HTML5", icon: <FaHtml5 className="text-orange-600 w-6 h-6" /> },
      { name: "CSS3", icon: <FaCss3Alt className="text-blue-600 w-6 h-6" /> },
      { name: "JavaScript", icon: <FaJsSquare className="text-yellow-400 w-6 h-6" /> },
      { name: "React.js", icon: <FaReact className="text-cyan-400 w-6 h-6" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-teal-400 w-6 h-6" /> },
    ],
  },
  {
    category: "Back-End Development",
    skills: [
      { name: "Node.js", icon: <FaNodeJs className="text-green-600 w-6 h-6" /> },
      { name: "Express", icon: <SiExpress className="text-gray-200 w-6 h-6" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-green-700 w-6 h-6" /> },
    ],
  },
  {
    category: "UI/UX & Design Tools",
    skills: [
      { name: "Canva", icon: <SiCanva className="text-blue-400 w-6 h-6" /> },
      { name: "Adobe Photoshop", icon: <SiAdobephotoshop className="text-blue-700 w-6 h-6" /> },
      { name: "Figma", icon: <SiFigma className="text-pink-500 w-6 h-6" /> },
    ],
  },
  {
    category: "Other Services",
    skills: [
      { name: "Full-Stack Project Delivery", icon: <FaProjectDiagram className="text-indigo-400 w-6 h-6" /> },
      { name: "Responsive Web Design", icon: <FaMobileAlt className="text-green-400 w-6 h-6" /> },
      { name: "AI & Automation Tools", icon: <FaRobot className="text-yellow-400 w-6 h-6" /> },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 text-white p-10"
    >
      <h2 className="text-5xl font-bold mb-10 text-center bg-clip-text text-transparent bg-gradient-to-br from-pink-400 via-red-500 to-yellow-300 animate-pulse">
        Skills & Services
      </h2>

      <div className="max-w-5xl mx-auto space-y-12">
        {skillCategories.map(({ category, skills }) => (
          <div key={category}>
            <h3 className="text-3xl font-semibold mb-6">{category}</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 list-none">
              {skills.map(({ name, icon }) => (
                <li
                  key={name}
                  className="flex items-center gap-4 bg-gray-800 rounded-lg p-4 shadow-md border border-indigo-600"
                >
                  {icon && <div>{icon}</div>}
                  <span className="text-lg font-medium">{name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
