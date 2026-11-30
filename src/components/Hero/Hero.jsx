import React, { useState } from "react";
import heroImage from "../../assets/imagehero-removebg-preview.png";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { DownloadIcon, Mail } from "lucide-react";
//import CV from "../../assets/Varsha_CV.pdf";

const Hero = () => {
  const [isZoomed, setIsZoomed] = useState(false);

  const socialIcons = [
    {
      icon: FaGithub,
      link: "https://github.com/varsha-2530",
      label: "GitHub",
    },
    {
      icon: FaLinkedin,
      link: "https://linkedin.com/in/varsha-050211282",
      label: "LinkedIn",
    },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden py-20 sm:py-24"
    >
      <div className="container mx-auto px-4 sm:px-8 lg:px-16 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Profile Image */}
          <div
            className="w-full lg:w-2/5 flex justify-center"
            data-aos="fade-right"
          >
            <div
              className="relative group cursor-pointer"
              onClick={() => setIsZoomed(!isZoomed)}
            >
              {/* Background Glow */}
              <div
                className={`absolute inset-0 rounded-full bg-gradient-to-r from-red-500 to-red-800 blur-2xl transition-all duration-500
                ${isZoomed ? "opacity-70 scale-110" : "opacity-30 scale-100"}
                sm:group-hover:opacity-70 sm:group-hover:scale-110`}
              ></div>

              {/* Image Container */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 animate-[float_4s_ease-in-out_infinite]">
                {/* Profile Image */}
                <img
                  src={heroImage}
                  alt="Profile"
                  className={`w-full h-full object-cover rounded-full relative z-10
                  transition-transform duration-700 ease-in-out
                  ${isZoomed ? "scale-110" : "scale-100"}
                  sm:group-hover:scale-110`}
                />

                {/* Outer Border */}
                <div
                  className={`absolute inset-0 rounded-full border-2 border-red-500/60
                  transition-all duration-700 ease-in-out pointer-events-none
                  ${isZoomed ? "scale-125 border-red-500" : "scale-105"}
                  sm:group-hover:scale-125 sm:group-hover:border-red-500`}
                ></div>

                {/* Inner Border */}
                <div
                  className="absolute inset-0 rounded-full border border-red-400/30 scale-95
                  sm:group-hover:scale-90 transition-transform duration-500 pointer-events-none"
                ></div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div
            className="w-full lg:w-3/5 flex flex-col items-center lg:items-start text-center lg:text-left"
            data-aos="fade-left"
          >
            {/* Available For Work Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>

              <span className="text-sm font-medium text-gray-700 dark:text-red-300">
                Available for work
              </span>
            </div>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-3 dark:text-white
             text-gray-900"
            >
              Hi, I'm{" "}
              <span className="text-red-700 dark:text-red-400 ">Varsha</span>
            </h1>

            <h2 className="text-xl sm:text-2xl font-mono mb-4 dark:text-red-400 text-red-600">
              <span className="text-gray-400 dark:text-gray-500">&lt; </span>
              Full Stack Developer
              <span className="text-gray-400 dark:text-gray-500"> &gt;</span>
            </h2>

            <p className="mb-6 leading-relaxed max-w-md lg:max-w-lg  text-gray-600 dark:text-gray-300">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eum,
              impedit!
            </p>

            <div className="flex gap-8 mb-7">
              {[
                { number: "2+", label: "Years Experience" },
                { number: "15+", label: "Projects Done" },
                { number: "10+", label: "Happy Clients" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold dark:text-white text-gray-900">
                    {stat.number}
                  </div>
                  <div className="text-xs dark:text-gray-400 text-gray-600">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button
                disabled
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full
    text-white font-semibold bg-gradient-to-r from-red-600 to-red-800
    opacity-70 cursor-not-allowed"
              >
                <DownloadIcon size={20} />
                CV Coming Soon
              </button>
              <a
  href="mailto:your-email@gmail.com?subject=Hiring%20Inquiry"
  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full
  border-2 border-red-600 text-red-600 dark:text-red-400
  font-semibold hover:bg-red-600 hover:text-white
  transition-all duration-300 hover:scale-105"
>
  <Mail size={20} />
  Hire Me
</a>
            </div>

            {/* Social Icons */}
            {/* <div className="flex items-center justify-center lg:justify-start gap-5 mt-2">

              {socialIcons.map((item, index) => {
                const Icon = item.icon;

                return (
                  <a
                    key={index}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center
                    rounded-full border border-red-500/30
                    text-gray-700 dark:text-gray-200
                    text-xl sm:text-2xl
                    hover:bg-red-500 hover:text-white hover:scale-110
                    active:bg-red-500 active:text-white active:scale-110
                    transition-all duration-300"
                  >
                    <Icon />
                  </a>
                );
              })}

            </div> */}
          </div>
        </div>
      </div>

      {/* Floating Animation */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-\\[float_4s_ease-in-out_infinite\\] {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
