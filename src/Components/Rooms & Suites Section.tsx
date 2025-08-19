import { BedDouble, Waves, Wine } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const RoomsAndSuitesSection = () => {
  const rooms = [
    {
      title: "Deluxe Room",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdmRl4W83IHLQMr-aUdXM7p5-MhY540lGIbQ&s",
      desc: "Spacious room with king-size bed and city view.",
    },
    {
      title: "Executive Suite",
      img: "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg",
      desc: "Luxury suite with private lounge and balcony.",
    },
    {
      title: "Royal Suite",
      img: "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg",
      desc: "Premium suite with ocean view and private pool.",
    },
    {
      title: "Presidential Suite",
      img: "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg",
      desc: "Top-class suite with luxury spa access.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Our Rooms & Suites
        </h2>

        {/* Scrollable container */}
        <div className="flex space-x-6 overflow-x-auto scrollbar-hide pb-4">
          {rooms.map((room, i) => (
            <motion.div
              key={i}
              className="min-w-[320px] bg-white shadow-md rounded-2xl overflow-hidden"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={i}
            >
              <img
                src={room.img}
                alt={room.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6 space-y-5">
                <h3 className="font-semibold text-lg">{room.title}</h3>
                <div className="flex space-x-6">
                  <div className="flex items-center gap-2">
                    <Waves className="w-5 h-5 text-emerald-600" />
                    <span className="text-sm">Ocean view</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wine className="w-5 h-5 text-emerald-600" />
                    <span className="text-sm">Free minibar</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BedDouble className="w-5 h-5 text-emerald-600" />
                    <span className="text-sm">King-size bed</span>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mt-2">{room.desc}</p>
                <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Read More
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoomsAndSuitesSection;
