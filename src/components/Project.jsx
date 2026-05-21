import React from "react";

function Project() {
  const projects = [
    {
      title: "Portfolio Website",
      description:
        "Modern personal portfolio website using React and Tailwind CSS.",
    },
    {
      title: "E-Commerce UI",
      description:
        "Responsive shopping website design with beautiful animations.",
    },
    {
      title: "Weather App",
      description:
        "Weather forecast application using API integration and React.",
    },
  ];

  return (
    <div
      id="projects"
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-black"
    >

      {/* Background Glow */}
      <div className="absolute top-0 left-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"></div>

      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl"></div>

      {/* Animated Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"></div>

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-16">

        {/* Heading */}
        <h1 className="text-center text-5xl font-black text-white md:text-7xl">
          My <span className="text-cyan-400">Projects</span>
        </h1>

        <p className="mt-6 max-w-3xl text-center text-lg leading-8 text-slate-300 md:text-xl">
          Some creative and modern projects built using
          React, Tailwind CSS, and JavaScript.
        </p>

        {/* Project Cards */}
        <div className="mt-16 grid w-full max-w-7xl gap-10 md:grid-cols-3">

          {projects.map((project, index) => (
            <div
              key={index}
              className="group rounded-[35px] border border-white/10 bg-white/10 p-8 backdrop-blur-xl shadow-2xl transition duration-500 hover:-translate-y-3 hover:bg-white/15"
            >

              {/* Top Icon */}
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/20 text-3xl shadow-lg">
                🚀
              </div>

              {/* Title */}
              <h2 className="mt-8 text-3xl font-bold text-white">
                {project.title}
              </h2>

              {/* Description */}
              <p className="mt-5 text-lg leading-8 text-slate-300">
                {project.description}
              </p>

              {/* Button */}
              <button
                type="button"
                className="mt-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-base font-bold text-white shadow-lg transition duration-300 hover:scale-105 hover:shadow-cyan-500/40"
              >
                View Project
              </button>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}

export default Project;