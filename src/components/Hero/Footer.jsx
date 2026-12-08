
import React from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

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
    {
      icon: FaTwitter,
      link: "https://twitter.com/yourusername",
      label: "Twitter",
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#250507] via-[#100506] to-black py-6 border-t border-red-900/30">

      <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-6 text-center mb-20">

        {/* Portfolio */}
        <div className="flex flex-col items-center lg:items-start">
          <h3 className="text-2xl font-bold text-red-400">
            Portfolio
          </h3>

          <p className="text-white text-sm font-semibold">
            Full Stack Developer
          </p>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-7">
          {socialLinks.map((social, index) => {
            const Icon = social.icon;

            return (
              <a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-white text-2xl hover:text-red-400 hover:-translate-y-1 transition-all duration-300"
              >
                <Icon />
              </a>
            );
          })}
        </div>

        {/* Copyright */}
        <p className="text-gray-300 text-sm font-medium">
          {currentYear} Made with{" "}
          <span className="text-red-500 text-lg">♥</span>
          {" "}by{" "}
          <span className="text-red-400 font-bold">
            QualiCode
          </span>
        </p>

      </div>
    </footer>
  );
};

export default Footer;
