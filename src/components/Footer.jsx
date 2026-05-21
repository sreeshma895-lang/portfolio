import React from "react";

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-cyan-500/20 bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">

      {/* Background Glow */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl"></div>

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"></div>

      {/* Animated Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"></div>

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3">

        {/* Brand */}
        <div>
          <h2 className="text-4xl font-black tracking-[4px]">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-sky-300 bg-clip-text text-transparent">
              SREESHMA
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Creating futuristic web experiences with React,
            Tailwind CSS, and smooth modern UI designs.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-2xl font-bold text-white">
            Quick Links
          </h3>

          <ul className="mt-6 space-y-5">

            {[
              { name: "Home", path: "#home" },
              { name: "About", path: "#about" },
              { name: "Education", path: "#education" },
              { name: "Projects", path: "#projects" },
              { name: "Contact", path: "#contact" },
            ].map((item) => (
              <li key={item.name}>
                <a
                  href={item.path}
                  className="group flex items-center text-lg text-slate-300 transition duration-300 hover:text-cyan-400"
                >
                  <span className="mr-2 transition duration-300 group-hover:translate-x-2">
                    →
                  </span>

                  {item.name}
                </a>
              </li>
            ))}

          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-2xl font-bold text-white">
            Contact
          </h3>

          <p className="mt-6 text-lg text-slate-300">
            example@gmail.com
          </p>

          <p className="mt-3 text-lg text-slate-300">
            +91 98765 43210
          </p>

          {/* Social Icons */}
          <div className="mt-8 flex gap-5">

            {["F", "I", "T"].map((icon) => (
              <div
                key={icon}
                className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-cyan-500/20 bg-white/5 text-xl font-bold text-white backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 hover:shadow-lg hover:shadow-cyan-500/30"
              >
                {icon}
              </div>
            ))}

          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="relative z-10 border-t border-cyan-500/10 py-6 text-center text-slate-400">
        © 2026 Sreeshma Portfolio. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;