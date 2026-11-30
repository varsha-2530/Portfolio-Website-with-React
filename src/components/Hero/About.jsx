
import React from "react";
import { ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import about from "../../assets/imagehero-removebg-preview.png";

const About = () => {
  const socialLinks = [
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
      id="about"
      className="min-h-screen flex items-center py-20 px-4 sm:px-6 overflow-hidden relative"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">

        {/* Left Content */}
        <div
          className="order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left"
          data-aos="fade-right"
        >
          {/* About Me Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-4">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>

            <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase dark:text-red-300 text-red-600">
              About Me
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 dark:text-white text-gray-900 leading-tight">
            Turning Ideas Into
            <span className="text-red-600 dark:text-red-400 block">
              Digital Reality
            </span>
          </h2>

          {/* Description */}
          <p className="text-base lg:text-lg mb-8 leading-relaxed dark:text-gray-300 text-gray-600 max-w-xl">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vel
            error debitis commodi! Voluptas eveniet eius ratione. Accusantium,
            commodi. Dicta repellat praesentium officia voluptatum fugiat nisi
            reprehenderit a consequatur. Accusamus, ratione.
          </p>

          {/* Social Links */}
          <div className="flex gap-4 mb-6">
            {socialLinks.map((social, index) => {
              const IconComponent = social.icon;

              return (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  data-aos="zoom-in"
                  data-aos-delay={index * 100}
                  className="w-12 h-12 rounded-full flex items-center justify-center text-xl border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 text-gray-700 dark:text-gray-300 hover:bg-red-500 hover:text-white hover:border-red-500 hover:scale-110 hover:shadow-lg hover:shadow-red-500/30 transition-all duration-300 ease-in-out"
                >
                  <IconComponent />
                </a>
              );
            })}
          </div>

          {/* Let's Talk Button */}
          <a
            href="#contact"
            data-aos="fade-up"
            data-aos-delay="300"
            className="group inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full text-white font-semibold bg-gradient-to-r from-red-600 to-red-800 hover:shadow-[0_0_40px_rgba(220,38,38,0.7)] transition-all duration-300 transform hover:scale-105"
          >
            Let's Talk
            <ArrowRight size={18} />
          </a>
        </div>

        {/* Right Image */}
        <div
          className="relative order-1 lg:order-2 flex justify-center"
          data-aos="fade-left"
        >
          <div className="relative w-full max-w-sm sm:max-w-md">

            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-[40%_60%_60%_40%/40%_60%_70%_60%] filter blur-xl opacity-40 animate-pulse"></div>

            {/* Image Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-[40%_60%_60%_40%/40%_60%_70%_60%] transform rotate-3 scale-105"></div>

            {/* About Image */}
            <img
              src={about}
              alt="Varsha - Full Stack Developer"
              className="relative w-full h-auto object-cover rounded-[40%_60%_60%_40%/40%_60%_70%_60%]"
            />

          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
