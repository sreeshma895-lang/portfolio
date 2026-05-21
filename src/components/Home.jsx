import React from "react";
import profile from "../assets/pic.jpg";

function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">
      
      {/* ================= Animated Background ================= */}

      {/* Gradient Glow */}
      <div className="absolute top-0 left-0 h-[500px] w-[500px] animate-pulse rounded-full bg-cyan-500/20 blur-3xl"></div>

      <div className="absolute bottom-0 right-0 h-[500px] w-[500px] animate-pulse rounded-full bg-purple-500/20 blur-3xl"></div>

      {/* Animated Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"></div>

      {/* Floating Animated Balls */}
      <div className="absolute top-20 left-20 h-24 w-24 animate-bounce rounded-full bg-cyan-400/10"></div>

      <div className="absolute top-1/2 right-20 h-20 w-20 animate-ping rounded-full bg-purple-400/10"></div>

      <div className="absolute bottom-24 left-1/3 h-16 w-16 animate-bounce rounded-full bg-blue-400/10"></div>

      {/* ================= NAVBAR ================= */}
     

      {/* ================= HERO SECTION ================= */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
        
        {/* Robot Animation Container */}
        <div className="relative flex items-center justify-center">
          
          {/* Rotating Ring */}
          <div className="absolute h-[340px] w-[340px] animate-spin rounded-full border-t-4 border-cyan-400 border-b-4 border-purple-500"></div>

          {/* Glow */}
          <div className="absolute h-[300px] w-[300px] animate-pulse rounded-full bg-cyan-400/20 blur-3xl"></div>

          {/* Robot Image */}
          <img
            src={profile}
            alt="Robot"
            className="relative z-10 h-72 w-72 rounded-full border-4 border-cyan-400 object-cover shadow-[0_0_60px_rgba(34,211,238,0.6)] transition duration-500 hover:scale-105"
          />

          {/* Orbit Circles */}
          <div className="absolute h-[420px] w-[420px] animate-spin rounded-full border border-white/10"></div>

          <div className="absolute top-0 h-8 w-8 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400"></div>

          <div className="absolute bottom-0 h-6 w-6 rounded-full bg-purple-400 shadow-lg shadow-purple-400"></div>
        </div>

        {/* Main Heading */}
        <h1 className="mt-14 text-6xl font-black leading-tight md:text-8xl">
          
          <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
            SREESHMA
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 max-w-4xl text-lg leading-9 text-slate-300 md:text-2xl">
          Creative Frontend Developer building futuristic,
          animated, and responsive websites using
          React and Tailwind CSS.
        </p>

        {/* Buttons */}
        <div className="mt-12 flex flex-wrap justify-center gap-6">
          
          <button
            type="button"
            className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-10 py-4 text-lg font-bold text-white shadow-2xl transition duration-300 hover:scale-110 hover:shadow-cyan-500/50"
          >
            Get Started
          </button>

          <button
            type="button"
            className="rounded-full border border-white/20 bg-white/10 px-10 py-4 text-lg font-bold text-white backdrop-blur-lg transition duration-300 hover:scale-110 hover:bg-white/20"
          >
            Explore More
          </button>
        </div>

        {/* Stats */}
        <div className="mt-20 grid gap-8 md:grid-cols-3">
          
          {[
            { number: "100+", text: "Projects" },
            { number: "50+", text: "Clients" },
            { number: "5★", text: "Ratings" },
          ].map((item) => (
            <div
              key={item.text}
              className="rounded-3xl border border-white/10 bg-white/10 px-10 py-8 backdrop-blur-xl transition duration-300 hover:-translate-y-3 hover:bg-white/15"
            >
              <h2 className="text-5xl font-black text-cyan-400">
                {item.number}
              </h2>

              <p className="mt-4 text-lg text-slate-300">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FOOTER ================= */}
     
    </div>
  );
}

export default Home;    