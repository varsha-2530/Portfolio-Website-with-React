import React, { useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Code2 } from "lucide-react";

const Projects = () => {
  const scrollRef = useRef(null);

  // Projects Data
  const projectsData = [
    {
      id: 1,
      title: "Healthcare Website",
      description:
        "A responsive healthcare website with doctor profiles, appointment booking, service pages and an easy-to-use interface.",
      imageUrl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwjxypz6e4U6WIAwpn5L0tQ5AgOg3xiMmKyQz38yYyaA&s=10",
      githubUrl: "https://github.com/your-username/project",
      liveUrl: "https://example.com",
      tags: ["React", "JavaScript", "Tailwind CSS", "Node.js"],
    },
    {
      id: 2,
      title: "E-Commerce Website",
      description:
        "A modern e-commerce platform featuring product listings, categories, user authentication and a smooth shopping experience.",
      imageUrl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPyZt828H1NZY9E-xrfLMDLX9TC-Te1wr2lgmIXzjcIg&s=10",
      githubUrl: "https://github.com/your-username/project",
      liveUrl: "https://example.com",
      tags: ["React", "Node.js", "Express.js", "MongoDB"],
    },
    {
      id: 3,
      title: "Business Portfolio Website",
      description:
        "A professional business website with responsive layouts, service sections, contact forms and optimized user experience.",
      imageUrl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQt9KVD_YdMjZUB-iBCXfWWwFIs8jkeeJ50CsQIn1kZk53R68bQbx3N-nc&s=10",
      githubUrl: "https://github.com/your-username/project",
      liveUrl: "https://example.com",
      tags: ["React", "JavaScript", "CSS", "REST API"],
    },
  ];

  // Duplicate Projects for Infinite Slider
  const infiniteProjects = [...projectsData, ...projectsData, ...projectsData];

  // Start Slider from Middle
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = scrollRef.current.scrollWidth / 3;
    }
  }, []);

  // Slider Navigation
  const handleScroll = (direction) => {
    const slider = scrollRef.current;
    if (!slider) return;

    const scrollAmount = slider.clientWidth;

    slider.scrollTo({
      left:
        direction === "left"
          ? slider.scrollLeft - scrollAmount
          : slider.scrollLeft + scrollAmount,
      behavior: "smooth",
    });

    setTimeout(() => {
      const currentSlider = scrollRef.current;
      if (!currentSlider) return;

      const singleSetWidth = currentSlider.scrollWidth / 3;

      if (currentSlider.scrollLeft < singleSetWidth * 0.5) {
        currentSlider.scrollLeft += singleSetWidth;
      } else if (currentSlider.scrollLeft >= singleSetWidth * 1.8) {
        currentSlider.scrollLeft -= singleSetWidth;
      }
    }, 550);
  };

  return (
    <section
      id="projects"
      className="py-20 relative overflow-hidden
      bg-gradient-to-br from-rose-50 via-pink-100 to-rose-100
      dark:bg-gradient-to-br dark:from-[#1f080c] dark:via-[#350d16] dark:to-[#4a101c]"
    >
      <div className="container mx-auto px-4 sm:px-8 lg:px-14 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-12 gap-6">
          <div className="text-center sm:text-left">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              My{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-400">
                Projects
              </span>
            </h2>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => handleScroll("left")}
              aria-label="Previous projects"
              className="p-3 rounded-full border-2
              border-gray-800 dark:border-zinc-200
              text-gray-800 dark:text-white
              hover:border-red-500 hover:text-red-500
              dark:hover:border-red-500
              transition-all duration-300"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              onClick={() => handleScroll("right")}
              aria-label="Next projects"
              className="p-3 rounded-full border-2
              border-gray-800 dark:border-zinc-200
              text-gray-800 dark:text-white
              hover:border-red-500 hover:text-red-500
              dark:hover:border-red-500
              transition-all duration-300"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>

        {/* Projects Slider */}
        <div
          ref={scrollRef}
          className="flex gap-6 snap-x snap-mandatory
          overflow-x-auto overflow-y-hidden w-full
          px-1 scroll-smooth scrollbar-none"
        >
          {infiniteProjects.map((project, index) => (
            <div
              key={`${project.id}-${index}`}
              className="basis-[calc((100%-24px)/1.15)]
    md:basis-[calc((100%-48px)/2.15)]
    lg:basis-[calc((100%-72px)/3.15)]
    shrink-0 snap-start group rounded-2xl
    overflow-hidden border border-red-900/40
    bg-[#29090b] hover:border-red-500/60
    transition-all duration-300
    hover:shadow-[0_15px_40px_rgba(220,38,38,0.15)]
    flex flex-col"
            >
              {/* Large Project Image */}
              <div className="relative h-56 sm:h-60 lg:h-64 overflow-hidden bg-zinc-900">
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover
          transition-transform duration-700
          group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-500">
                    Project Preview
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>

              {/* Compact Project Content */}
              <div className="p-5 flex flex-col grow">
                {/* Title */}
                <h3
                  className="text-xl font-bold text-white mb-2
      group-hover:text-red-400 transition-colors"
                >
                  {project.title}
                </h3>

                {/* Short Description */}
                <p className="text-sm text-gray-400 leading-6 line-clamp-2 mb-4">
                  {project.description}
                </p>

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-full
            bg-red-950 text-rose-300
            text-[11px] font-medium
            border border-red-900/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Bottom Links */}
                <div className="flex items-center gap-5 mt-auto pt-4 border-t border-red-900/40">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm
            font-semibold text-gray-300 hover:text-white
            transition-colors"
                    >
                      <Code2 size={17} />
                      Code
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm
            font-semibold text-gray-300 hover:text-red-400
            transition-colors"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
