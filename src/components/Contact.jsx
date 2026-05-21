import React from "react";

function Contact() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-black">
      
      {/* Background Glow Effects */}
      <div className="absolute top-0 left-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl"></div>

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-12">
        
        {/* Main Contact Container */}
        <div className="grid w-full max-w-6xl overflow-hidden rounded-[40px] border border-white/10 bg-white/10 backdrop-blur-xl shadow-2xl md:grid-cols-2">
          
          {/* Left Side */}
          <div className="flex flex-col justify-center bg-gradient-to-br from-cyan-500 to-blue-700 p-10 md:p-16 text-white">
            
            <h1 className="text-5xl font-extrabold md:text-6xl">
              Contact Us
            </h1>

            <p className="mt-6 text-lg leading-9 text-white/90">
              Have a project idea or any questions? 
              Feel free to contact us anytime.
              We are always ready to help and collaborate.
            </p>

            {/* Decorative Shapes */}
            <div className="mt-10 flex gap-4">
              <div className="h-16 w-16 rounded-full bg-white/20"></div>
              <div className="h-16 w-16 rounded-3xl bg-white/20 rotate-12"></div>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex flex-col justify-center p-10 md:p-16">
            
            {/* Contact Card */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-lg shadow-xl">
              
              {/* Email */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-white">
                  Email
                </h2>

                <p className="mt-3 text-lg text-slate-300">
                  example@gmail.com
                </p>
              </div>

              {/* Phone */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-white">
                  Phone
                </h2>

                <p className="mt-3 text-lg text-slate-300">
                  +91 98765 43210
                </p>
              </div>

              {/* Address */}
              <div>
                <h2 className="text-2xl font-bold text-white">
                  Address
                </h2>

                <p className="mt-3 text-lg leading-8 text-slate-300">
                  Trivandrum, Kerala, India
                </p>
              </div>

              {/* Button */}
              <button
                type="button"
                className="mt-10 w-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-4 text-lg font-semibold text-white shadow-lg transition duration-300 hover:scale-105"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;    