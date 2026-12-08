
import React from "react";
import { Send, Mail, MessageCircle, ArrowUpRight } from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-20 relative overflow-hidden bg-gradient-to-br from-rose-50 via-pink-100 to-rose-100 dark:from-[#1f080c] dark:via-[#350d16] dark:to-[#4a101c]"
    >
      <div className="container mx-auto px-6 max-w-6xl relative z-10">

        {/* Heading */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="text-red-500 dark:text-red-400 font-semibold tracking-widest uppercase text-sm">
            Contact Me
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-4 dark:text-white text-gray-800">
            Get In{" "}
            <span className="text-red-500 dark:text-red-400">
              Touch
            </span>
          </h2>

          <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            Have a project in mind or want to work together?
            Feel free to send me a message.
          </p>
        </div>

        {/* Contact Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left Content */}
          <div
            className="space-y-8 order-1"
            data-aos="fade-right"
          >
            <div>
              <h3 className="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white leading-tight mb-5">
                Let's Build Something{" "}
                <span className="text-red-500 dark:text-red-400">
                  Amazing
                </span>{" "}
                Together!
              </h3>

              <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-base sm:text-lg">
                I'm always open to discussing new projects,
                creative ideas, and opportunities to be part
                of your vision. Let's connect and create
                something meaningful.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-5">

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-500/10 flex items-center justify-center text-red-500">
                  <Mail size={22} />
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-white">
                    Email
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Feel free to email me anytime
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-500/10 flex items-center justify-center text-red-500">
                  <MessageCircle size={22} />
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-white">
                    Let's Connect
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Open to freelance and collaboration
                  </p>
                </div>
              </div>

            </div>

            {/* Availability */}
            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white/70 dark:bg-zinc-900/50 border border-red-100 dark:border-zinc-800">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Available for new opportunities
              </span>
              <ArrowUpRight size={16} className="text-red-500" />
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col gap-5 dark:bg-zinc-900/30 bg-white/50 p-8 sm:p-10 rounded-3xl border dark:border-zinc-800 border-gray-100 backdrop-blur-sm w-full max-w-xl mx-auto lg:mx-0 order-2"
            data-aos="fade-left"
          >
            <div className="mb-2">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                Send Me a Message
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                Fill out the form below and let's talk.
              </p>
            </div>

            {/* Name */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                required
                className="w-full px-5 py-3.5 rounded-xl outline-none border border-gray-200 dark:border-zinc-700 bg-white/80 dark:bg-zinc-800/70 text-gray-800 dark:text-white placeholder:text-gray-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/10 transition-all"
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Your Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                className="w-full px-5 py-3.5 rounded-xl outline-none border border-gray-200 dark:border-zinc-700 bg-white/80 dark:bg-zinc-800/70 text-gray-800 dark:text-white placeholder:text-gray-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/10 transition-all"
              />
            </div>

            {/* Subject */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                placeholder="Enter subject"
                required
                className="w-full px-5 py-3.5 rounded-xl outline-none border border-gray-200 dark:border-zinc-700 bg-white/80 dark:bg-zinc-800/70 text-gray-800 dark:text-white placeholder:text-gray-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/10 transition-all"
              />
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Your Message
              </label>
              <textarea
                name="message"
                rows="5"
                placeholder="Write your message here..."
                required
                className="w-full px-5 py-3.5 rounded-xl outline-none border border-gray-200 dark:border-zinc-700 bg-white/80 dark:bg-zinc-800/70 text-gray-800 dark:text-white placeholder:text-gray-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/10 transition-all resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white font-semibold shadow-lg shadow-red-500/20 hover:shadow-red-500/30 transition-all duration-300 hover:-translate-y-1"
            >
              Send Message
              <Send size={18} />
            </button>

          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
