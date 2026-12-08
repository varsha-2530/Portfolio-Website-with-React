import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Award,
  CalendarDays,
  ExternalLink,
  Eye,
  X,
  ZoomIn,
  BriefcaseBusiness,
  GraduationCap,
} from "lucide-react";

import imagehero from "../../assets/imagehero-removebg-preview.png";
import certificateImg from "../../assets/Certificates.jpg";
import experienceCertificate from "../../assets/Certificates.jpg";

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const Certificates = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  // Certificate Data
  const certificates = [
    {
      id: 1,
      title: "Course Completion Certificate",
      issuer: "Course Certification",
      date: "2025",
      type: "Course Certificate",
      description:
        "Successfully completed professional training and gained practical knowledge of web development.",
      image: certificateImg,
      icon: GraduationCap,
    },
    {
      id: 2,
      title: "Full Stack Developer",
      issuer: "Zwolf Consultancy",
      date: "2025 - 2026",
      type: "Professional Experience",
      description:
        "Professional experience including internship and full-time work as a Full Stack Developer.",
      image: experienceCertificate,
      icon: BriefcaseBusiness,
    },
  ];

  return (
    <section
      id="certificates"
      className="relative min-h-screen overflow-hidden py-16 sm:py-20 lg:py-24"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-red-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-red-700/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
          {/* LEFT SIDE - PROFILE IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
            className="lg:col-span-5 w-full flex justify-center"
          >
            <div className="relative w-full max-w-[430px]">
              {/* Outer Ring */}
              <div
                className="absolute inset-[-24px] sm:inset-[-32px]
  rounded-[48%] border border-red-500/30
  pointer-events-none"
              />

              {/* Inner Ring */}
              <div
                className="absolute inset-[-10px] sm:inset-[-14px]
  rounded-[48%] border border-red-500/20
  pointer-events-none"
              />

              {/* Main Image Container */}
              <div
                className="relative w-full aspect-[4/5]
               "
              >
                {/* Background Glow */}
                <div
                  className="absolute inset-0
                  bg-[radial-gradient(ellipse_at_center,rgba(220,38,60,0.35),transparent_70%)]"
                />

                {/* Bottom Glow */}
                <div
                  className="absolute bottom-0 left-1/2
                  -translate-x-1/2 w-[75%] h-32
                  bg-red-600/30 blur-[65px] rounded-full"
                />

                {/* Profile Image - NO FLOATING ICONS */}
                <motion.img
                  src={imagehero}
                  alt="Varsha - Full Stack Developer"
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 z-10
                  w-full h-full object-contain object-bottom"
                />
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE - CERTIFICATES */}
          <div className="lg:col-span-7 w-full">
            {/* Section Heading */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mb-10 sm:mb-12"
            >
              {/* Small Badge */}
              <div
                className="inline-flex items-center gap-2 px-4 py-2
                rounded-full bg-red-500/10 border border-red-500/20 mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />

                <span className="text-red-500 text-sm font-semibold">
                  Certifications
                </span>
              </div>

              {/* Heading */}
              <h2
                className="text-4xl sm:text-5xl lg:text-6xl
                font-extrabold text-gray-900 dark:text-white tracking-tight"
              >
                My{" "}
                <span
                  className="text-transparent bg-clip-text
                  bg-gradient-to-r from-red-500 to-rose-400"
                >
                  Certificates
                </span>
              </h2>

              <p
                className="mt-5 text-gray-600 dark:text-gray-400
                text-sm sm:text-base max-w-xl leading-relaxed"
              >
                A showcase of my learning achievements, professional experience
                and continuous growth as a Full Stack Developer.
              </p>
            </motion.div>

            {/* Certificate List */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="w-full"
            >
              {certificates.map((certificate) => {
                const Icon = certificate.icon;

                return (
                  <motion.button
                    key={certificate.id}
                    variants={itemVariants}
                    type="button"
                    onClick={() => setSelectedCertificate(certificate)}
                    className="group w-full text-left relative
                    py-6 sm:py-8
                    border-b border-gray-200 dark:border-white/10
                    hover:border-red-500/40 transition-all duration-300
                    focus:outline-none focus-visible:ring-2
                    focus-visible:ring-red-500 rounded-sm"
                  >
                    <div
                      className="flex flex-col sm:flex-row
                      sm:items-center gap-4 sm:gap-6"
                    >
                      {/* Certificate Icon */}
                      <div
                        className="shrink-0 w-12 h-12 sm:w-14 sm:h-14
                        rounded-xl flex items-center justify-center
                        bg-red-500/10 text-red-500
                        group-hover:bg-red-600 group-hover:text-white
                        group-hover:scale-110 transition-all duration-300"
                      >
                        <Icon size={25} />
                      </div>

                      {/* Certificate Information */}
                      <div className="flex-1 min-w-0">
                        <h3
                          className="text-base sm:text-xl font-bold
                          text-gray-900 dark:text-white
                          group-hover:text-red-500 transition-colors"
                        >
                          {certificate.title}
                        </h3>

                        <p
                          className="text-sm sm:text-base text-gray-500
                          dark:text-gray-400 mt-2"
                        >
                          {certificate.issuer}
                        </p>

                        <p
                          className="text-xs text-gray-400
                          dark:text-gray-500 mt-1"
                        >
                          {certificate.type}
                        </p>
                      </div>

                      {/* Date and View */}
                      <div
                        className="shrink-0 flex flex-row sm:flex-col
                        items-center sm:items-end justify-between
                        sm:justify-center gap-3"
                      >
                        <div
                          className="flex items-center gap-2
                          text-gray-500 dark:text-gray-400
                          text-xs sm:text-sm"
                        >
                          <CalendarDays size={16} className="text-red-500" />

                          <span>{certificate.date}</span>
                        </div>

                        <span
                          className="flex items-center gap-1.5
                          text-xs sm:text-sm font-semibold text-red-500
                          group-hover:text-red-400 transition-colors"
                        >
                          <Eye size={15} />
                          View
                          <ExternalLink size={13} />
                        </span>
                      </div>
                    </div>

                    {/* Hover Line */}
                    <div
                      className="absolute bottom-0 left-0
                      w-0 h-[2px]
                      bg-gradient-to-r from-red-600 to-rose-400
                      group-hover:w-full transition-all duration-500"
                    />
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Bottom Note */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mt-8
              text-sm text-gray-500 dark:text-gray-400"
            >
              <Award size={19} className="text-red-500" />

              <p>Learning, building and growing every day.</p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* CERTIFICATE PREVIEW MODAL */}
      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCertificate(null)}
            className="fixed inset-0 z-[100]
            bg-black/90 backdrop-blur-md
            flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 30 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCertificate(null)}
                className="absolute -top-12 right-0
                text-white hover:text-red-500 transition-colors"
                aria-label="Close certificate"
              >
                <X size={30} />
              </button>

              {/* Modal Header */}
              <div
                className="flex items-center justify-between
                mb-5 text-white"
              >
                <div>
                  <h3 className="font-bold text-lg sm:text-2xl">
                    {selectedCertificate.title}
                  </h3>

                  <p className="text-sm text-gray-400 mt-1">
                    {selectedCertificate.issuer}
                  </p>
                </div>

                <ZoomIn size={25} className="text-red-400" />
              </div>

              {/* Certificate Image */}
              <div
                className="bg-white rounded-xl
                overflow-hidden shadow-2xl p-2"
              >
                <img
                  src={selectedCertificate.image}
                  alt={selectedCertificate.title}
                  className="w-full max-h-[75vh] object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
