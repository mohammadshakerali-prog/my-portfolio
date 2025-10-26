
import React from "react";

const Hero = () => {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center bg-gradient-to-br from-gray-900 via-indigo-900 to-black">
      <div className="text-white px-6">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-4 animate-pulse">
          Hi, I'm <span className="text-indigo-400">Shaker</span>
        </h1>
        <p className="text-lg md:text-2xl mb-6 text-gray-300">
          I design and build modern, responsive, and creative websites using{" "}
          <span className="text-indigo-400">React</span>,{" "}
          <span className="text-indigo-400">Tailwind</span>,{" "}
          <span className="text-indigo-400">Canva</span>, and{" "}
          <span className="text-indigo-400">Photoshop</span>.
        </p>
        <div className="flex gap-6 justify-center">
          <a
            href="#projects"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition-all duration-300"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="bg-gray-800 hover:bg-indigo-600 border border-indigo-500 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition-all duration-300"
          >
            Hire Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
