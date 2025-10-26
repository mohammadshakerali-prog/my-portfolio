
import React from "react";

const About = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-purple-900 via-indigo-900 to-blue-900 p-8 text-center">
      <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-br from-pink-400 via-red-500 to-yellow-300 animate-pulse">
        About Me
      </h2>
      <p className="text-lg md:text-xl text-white mb-8 max-w-2xl">
        I am a passionate web developer and designer, creating responsive, modern websites.  
        I love blending colors and animations to make digital experiences memorable.  
        Let me bring your ideas to life with sleek visuals and seamless code!
      </p>
      <button className="px-8 py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-lg shadow-lg transition duration-300">
        Learn More
      </button>
    </section>
  );
};

export default About;

