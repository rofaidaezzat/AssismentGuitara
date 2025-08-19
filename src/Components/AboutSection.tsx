import React from "react";
import { Button } from "./UI/button";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.5,
      staggerChildren: 0.2,
      ease: [0.16, 1, 0.3, 1], // cubic-bezier for easeOut
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1], // cubic-bezier لـ easeOut
    },
  },
};

const AboutSection = () => {
  return (
    <motion.div
      className="max-w-6xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center px-6"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {/* Image with animation */}
      <motion.div variants={itemVariants}>
        <img
          src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80"
          alt="Hotel Interior"
          className="rounded-2xl shadow-lg"
        />
      </motion.div>

      {/* Text content with animation */}
      <motion.div variants={itemVariants}>
        <span className="text-sm font-semibold text-emerald-700 uppercase tracking-wide">
          About Fixyland
        </span>
        <h2 className="text-3xl font-bold mt-2 mb-4">
          World Class Luxury Hotel and Resort Near City
        </h2>
        <p className="text-gray-600 mb-6">
          There are many variations of passages of Lorem Ipsum available, but
          the majority have suffered alteration in some form, by injected
          humour, or randomised words which don’t look even.
        </p>

        <motion.ul
          className="space-y-4 mb-6"
          variants={containerVariants}
          initial={false}
          animate="visible"
        >
          {[
            "Free WiFi in all rooms",
            "24/7 Room Service",
            "Luxury Spa & Wellness Center",
            "Swimming Pool with City View",
          ].map((item) => (
            <motion.li
              key={item}
              className="flex gap-3 items-start"
              variants={itemVariants}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 text-emerald-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <p className="font-medium">{item}</p>
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </motion.div>
  );
};

export default AboutSection;
