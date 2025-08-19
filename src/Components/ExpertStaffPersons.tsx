import React from "react";
import {
  Coffee,
  Utensils,
  Wine,
  Bed,
  Plane,
  Sun,
  TreePalm,
} from "lucide-react";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};

const iconVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.15, duration: 0.5, ease: "easeOut" },
  }),
};

const StaffSection = () => {
  return (
    <div className="w-full">
      {/* Green Background */}
      <div className="bg-emerald-700 pt-20 pb-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-wide text-emerald-200">
            Popular Staff
          </span>
          <h2 className="text-3xl font-bold text-white mt-2 mb-12">
            Expert Staff Persons
          </h2>

          {/* Staff Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                name: "Michael Dean",
                role: "Chef Master",
                img: "https://www.shutterstock.com/image-photo/young-elegant-bellboy-uniform-pushing-260nw-2271456485.jpg",
              },
              {
                name: "Arnold Taylor",
                role: "Room Service",
                img: "https://media.istockphoto.com/id/1469919334/photo/a-happy-receptionist-is-talking-with-hotel-guest-and-making-a-reservation-on-a-tablet.jpg?s=612x612&w=0&k=20&c=emZtkbAtRC0w5ixLirWaw6BzjIat3Ao0w1UqdVyRX6k=",
              },
              {
                name: "Michael Dean",
                role: "Assistant Chef",
                img: "https://plus.unsplash.com/premium_photo-1683134374806-9ea735de4b37?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aG90ZWwlMjBzdGFmZnxlbnwwfHwwfHx8MA%3D%3D",
              },
              {
                name: "Michael Dean",
                role: "Supervisor",
                img: "https://www.shutterstock.com/image-photo/portrait-smiling-black-man-training-260nw-2465756251.jpg",
              },
            ].map((staff, i) => (
              <motion.div
                key={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                custom={i}
                viewport={{ once: true, amount: 0.2 }}
                className="rounded-2xl shadow-lg overflow-hidden bg-white hover:shadow-xl transition-shadow duration-300"
              >
                {/* Staff Image */}
                <div className="overflow-hidden">
                  <img
                    src={staff.img}
                    alt={staff.name}
                    className="w-full h-64 object-cover transform hover:scale-105 transition-transform duration-500"
                  />
                </div>
                {/* White bottom card */}
                <div className="p-5 text-center bg-white">
                  <h3 className="text-lg font-semibold">{staff.name}</h3>
                  <p className="text-sm text-gray-500">{staff.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* White Section with Icons */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center gap-12 flex-wrap text-gray-400">
            {[Coffee, Utensils, Wine, Bed, Plane, Sun, TreePalm].map(
              (Icon, i) => (
                <motion.div
                  key={i}
                  variants={iconVariants}
                  initial="hidden"
                  whileInView="visible"
                  custom={i}
                  viewport={{ once: true }}
                  className="flex flex-col items-center"
                >
                  <Icon className="w-20 h-20 mb-2" />
                </motion.div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffSection;
