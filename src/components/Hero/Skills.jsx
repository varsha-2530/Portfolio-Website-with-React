
import React from "react";
import { motion } from "framer-motion";

const Skills = () => {
  const skills = [
    { name: "JavaScript", level: 90, color: "#F7DF1E" },
    { name: "React.js", level: 85, color: "#61DAFB" },
    { name: "HTML5", level: 95, color: "#E34F26" },
     { name: "CSS3", level: 90, color: "#1572B6" },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen py-20 px-4 sm:px-6 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-500/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-red-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Heading */}
        <div className="text-center mb-16" data-aos="fade-up">

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-5">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            <span className="text-sm font-medium dark:text-gray-300 text-gray-700">
              Expertise
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-5">
            My <span className="text-red-500">Skills</span>
          </h2>

          <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400 text-base sm:text-lg">
            Technologies and tools I use to build modern,
            responsive, and user-friendly web applications.
          </p>
        </div>

        {/* Circular Skills */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-10 md:gap-14 max-w-6xl mx-auto">

          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="flex flex-col items-center"
            >

              {/* Circle */}
              <div className="relative w-36 h-36 sm:w-44 sm:h-44">

                <svg
                  className="w-full h-full -rotate-90"
                  viewBox="0 0 160 160"
                >
                  {/* Background Circle */}
                  <circle
                    cx="80"
                    cy="80"
                    r="68"
                    stroke="currentColor"
                    strokeWidth="9"
                    fill="none"
                    className="text-gray-200 dark:text-gray-800"
                  />

                  {/* Progress Circle */}
                  <motion.circle
                    cx="80"
                    cy="80"
                    r="68"
                    stroke={skill.color}
                    strokeWidth="9"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray="427.26"
                    initial={{ strokeDashoffset: 427.26 }}
                    whileInView={{
                      strokeDashoffset:
                        427.26 - (427.26 * skill.level) / 100,
                    }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1.5,
                      delay: index * 0.15,
                      ease: "easeOut",
                    }}
                  />
                </svg>

                {/* Percentage */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                    {skill.level}%
                  </span>
                </div>

              </div>

              {/* Skill Name */}
              <h3
                className="mt-5 text-lg sm:text-xl font-semibold"
                style={{ color: skill.color }}
              >
                {skill.name}
              </h3>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Skills;
