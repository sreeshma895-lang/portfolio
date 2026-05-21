import React from "react";

function Education() {
  const educationData = [
    {
      title: "BSc Computer Science",
      year: "2022 - 2025",
      description: "Studied programming, databases, networking, and web development.",
    },
    {
      title: "Frontend Development Training",
      year: "2024",
      description: "Learned HTML, CSS, JavaScript, React, and Tailwind CSS.",
    },
    {
      title: "React JS Certification",
      year: "2025",
      description: "Completed advanced React concepts and responsive UI design.",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-black">
      
      {/* Background Glow */}
      <div className="absolute top-0 left-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl"></div>

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-14">
        
        {/* Heading */}
        <h1 className="text-center text-5xl font-extrabold text-white md:text-7xl">
          My <span className="text-cyan-400">Education</span>
        </h1>

        <p className="mt-5 max-w-3xl text-center text-lg leading-8 text-slate-300 md:text-xl">
          My academic journey and certifications in computer science
          and frontend web development.
        </p>

        {/* Education Cards */}
        <div className="mt-14 grid w-full max-w-6xl gap-8 md:grid-cols-3">
          
          {educationData.map((item, index) => (
            <div
              key={index}
              className="rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur-lg shadow-2xl transition duration-300 hover:-translate-y-2 hover:bg-white/15"
            >
              
              {/* Year */}
              <div className="inline-block rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-semibold text-cyan-300">
                {item.year}
              </div>

              {/* Title */}
              <h2 className="mt-6 text-3xl font-bold text-white">
                {item.title}
              </h2>

              {/* Description */}
              <p className="mt-5 text-lg leading-8 text-slate-300">
                {item.description}
              </p>

              {/* Button */}
              <button
                type="button"
                className="mt-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-base font-semibold text-white shadow-lg transition duration-300 hover:scale-105"
              >
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Education;      