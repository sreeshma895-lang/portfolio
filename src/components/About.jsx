import React from "react";

function About() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-black">
      
      {/* Background Glow Effects */}
      <div className="absolute top-0 left-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl"></div>

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-12">
        
        {/* Main Section */}
        <div className="grid w-full max-w-7xl items-center gap-12 md:grid-cols-2">
          
          {/* Left Side */}
          <div>
            <p className="mb-4 text-lg font-semibold uppercase tracking-[6px] text-cyan-400">
              About Us
            </p>

            <h1 className="text-5xl font-extrabold leading-tight text-white md:text-7xl">
              Building Modern
              <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Web Experiences
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-9 text-slate-300 md:text-xl">
              We create beautiful and responsive websites using
              React and Tailwind CSS. Our goal is to build
              modern, fast, and user-friendly web applications
              with creative UI designs and smooth performance.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-5">
              
              <button
                type="button"
                className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-xl transition duration-300 hover:scale-105"
              >
                Learn More
              </button>

              <button
                type="button"
                className="rounded-full border border-white/20 bg-white/10 px-8 py-4 text-lg font-semibold text-white backdrop-blur-md transition duration-300 hover:bg-white/20"
              >
                Explore
              </button>
            </div>
          </div>

          {/* Right Side */}
          <div className="relative flex items-center justify-center">
            
            {/* Main Glass Card */}
            <div className="relative flex h-[500px] w-[500px] items-center justify-center rounded-[40px] border border-white/10 bg-white/10 backdrop-blur-xl shadow-2xl">
              
              {/* Decorative Circles */}
              <div className="absolute h-80 w-80 rounded-full bg-cyan-500/20 blur-2xl"></div>
              <div className="absolute h-60 w-60 rounded-full border border-white/20"></div>
              <div className="absolute h-40 w-40 rounded-full border border-cyan-400/40"></div>

              {/* Text */}
              <h2 className="relative text-6xl font-black tracking-[10px] text-white md:text-7xl">
                REACT
              </h2>
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-10 -left-10 rounded-3xl border border-white/10 bg-white/10 px-8 py-6 backdrop-blur-lg shadow-xl">
              <h3 className="text-3xl font-bold text-cyan-400">
                100+
              </h3>

              <p className="mt-2 text-lg text-slate-300">
                Projects Completed
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;    