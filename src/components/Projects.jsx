import React, { useState } from "react";

const projects = [
  {
    title: "Personal Portfolio Website",
    description: "A modern React-based portfolio with responsive design.",
    imageUrl: "/assets/portfolio.jpg",
    liveUrl: "#",
    repoUrl: "#",
    category: "React"
  },
  {
    title: "E-Commerce Store",
    description: "Demo store with product grid, cart, and checkout flow.",
    imageUrl: "/assets/ecommerce.jpg",
    liveUrl: "#",
    repoUrl: "#",
    category: "React"
  },
  {
    title: "UI/UX Design Mockups",
    description: "Device-frame mockups of major mobile and web interfaces.",
    imageUrl: "/assets/uiux.jpg",
    liveUrl: "#",
    repoUrl: "#",
    category: "UI/UX"
  },
  {
    title: "Brand Visual & Logos",
    description: "Branding, style guides and custom logo projects.",
    imageUrl: "/assets/branding.jpg",
    liveUrl: "#",
    repoUrl: "#",
    category: "Branding"
  },
  {
    title: "AI & Automation Tools Demo",
    description: "Sample chatbot interface and workflow automation dashboard.",
    imageUrl: "/assets/ai-bot.jpg",
    liveUrl: "#",
    repoUrl: "#",
    category: "AI"
  },
  {
    title: "Custom Animations & Effects",
    description: "Creative animated UI effects showcased in GIFs/MP4.",
    imageUrl: "/assets/animation.jpg",
    liveUrl: "#",
    repoUrl: "#",
    category: "Animation"
  }
];

const categories = ["All", "React", "UI/UX", "Branding", "AI", "Animation"];

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section className="py-16 bg-gradient-to-r from-purple-900 via-indigo-900 to-blue-900 text-white">
      <h2 className="text-5xl font-bold text-center mb-8">Projects Gallery</h2>

      {/* Filter buttons */}
      <div className="flex justify-center gap-4 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded transition-colors duration-300 ease-in-out ${
              selectedCategory === category
                ? "bg-indigo-600 text-white shadow-lg"
                : "bg-gray-700 text-gray-300 hover:bg-indigo-500 hover:text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Project cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 px-6">
        {filteredProjects.map(({ title, description, imageUrl, liveUrl, repoUrl }) => (
          <div
            key={title}
            className="bg-gray-800 rounded-lg shadow-lg overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer"
            onClick={() => setSelectedProject({ title, description, imageUrl, liveUrl, repoUrl })}
          >
            <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">{title}</h3>
              <p className="mb-4">{description}</p>
              <div className="flex justify-between">
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-400 hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  Live Demo
                </a>
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-400 hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  Source Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex flex-col justify-center items-center z-50 p-4"
          onClick={() => setSelectedProject(null)} // Close on backdrop click
        >
          <div
            className="bg-gray-900 rounded-lg max-w-lg w-full p-6 relative"
            onClick={(e) => e.stopPropagation()} // Prevent modal close on content click
          >
            <img
              src={selectedProject.imageUrl}
              alt={selectedProject.title}
              className="w-full mb-4 rounded"
            />
            <h3 className="text-3xl font-bold mb-2">{selectedProject.title}</h3>
            <p className="mb-4">{selectedProject.description}</p>
            <div className="flex justify-between">
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-400 hover:underline"
              >
                Live Demo
              </a>
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-400 hover:underline"
              >
                Source Code
              </a>
            </div>
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-2 right-2 bg-gray-700 hover:bg-gray-600 rounded-full p-1 text-white"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
