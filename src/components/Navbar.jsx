import React from "react";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-white/5 backdrop-blur-2xl">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <h1 className="cursor-pointer text-4xl font-black tracking-[6px]">
          <span className="bg-gradient-to-r from-pink-300 via-white to-sky-300 bg-clip-text text-transparent">
            SREESHMA
          </span>
        </h1>

        {/* Nav Links */}
        <ul className="hidden items-center gap-10 md:flex">

          {/* Home */}
          <li className="group relative">
            <a
              href="#home"
              className="text-lg font-semibold text-white transition duration-300 hover:text-pink-200"
            >
              Home
            </a>

            <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
          </li>

          {/* About */}
          <li className="group relative">
            <a
              href="#about"
              className="text-lg font-semibold text-white transition duration-300 hover:text-pink-200"
            >
              About
            </a>

            <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
          </li>

          {/* Education */}
          <li className="group relative">
            <a
              href="#education"
              className="text-lg font-semibold text-white transition duration-300 hover:text-pink-200"
            >
              Education
            </a>

            <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
          </li>

          {/* Projects */}
          <li className="group relative">
            <a
              href="#projects"
              className="text-lg font-semibold text-white transition duration-300 hover:text-pink-200"
            >
              Projects
            </a>

            <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
          </li>

          {/* Contact */}
          <li className="group relative">
            <a
              href="#contact"
              className="text-lg font-semibold text-white transition duration-300 hover:text-pink-200"
            >
              Contact
            </a>

            <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
          </li>

        </ul>

        {/* Button */}
        <button
          type="button"
          className="rounded-full bg-white px-7 py-3 text-sm font-bold text-pink-500 shadow-lg transition duration-300 hover:scale-110 hover:bg-pink-100"
        >
          Login
        </button>

      </div>
    </nav>
  );
}

export default Navbar;