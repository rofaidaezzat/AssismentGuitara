import { CheckCircle2 } from "lucide-react";
import React from "react";
import { Button } from "./UI/button";
import { motion } from "framer-motion";

const textVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const imageVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.3, duration: 0.6, ease: "easeOut" },
  }),
};

const chipVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.9, duration: 0.6, ease: "easeOut" },
  },
};

const FoodDrinkSection = () => {
  return (
    <div className="mb-16">
      <div className="max-w-6xl mx-auto mt-16 px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Text Section */}
        <motion.div
          variants={textVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <span className="text-xs font-semibold tracking-wide uppercase text-emerald-700">
            Food & Drink
          </span>
          <h2 className="text-3xl font-bold mt-2 mb-4">
            Quality Food And Drink Your Trip Are Enjoyable
          </h2>
          <p className="text-gray-600 mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
            laoreet at luctus ligula congue, quis iaculis sem auctor. Aenean at
            sodales accumsan, interdum hendrerit lacus.
          </p>

          <ul className="space-y-4 mb-6">
            {[
              "Free Breakfast, Tea & Coffee",
              "Quality Foods & Drink",
              "Restaurant & Bar",
            ].map((item, i) => (
              <li key={item} className="flex gap-3 items-start">
                <CheckCircle2 className="mt-0.5 w-5 h-5 text-emerald-700" />
                <motion.div
                  variants={textVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                >
                  <p className="font-medium">{item}</p>
                  <p className="text-sm text-gray-600">
                    All the Lorem Ipsum generators on the Internet tend to
                    repeat predefined chunks.
                  </p>
                </motion.div>
              </li>
            ))}
          </ul>

          <Button className="bg-emerald-700 hover:bg-emerald-800">
            Learn More Hotel
          </Button>
        </motion.div>

        {/* Images Section */}
        <div className="grid grid-cols-2 gap-4 items-start">
          {[
            {
              src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=800&q=80",
              alt: "Juices",
              className: "w-full h-64 object-cover rounded-2xl shadow",
            },
            {
              src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80",
              alt: "Buffet",
              className: "w-full h-96 object-cover rounded-2xl shadow",
            },
          ].map((img, i) => (
            <motion.img
              key={i}
              src={img.src}
              alt={img.alt}
              className={img.className}
              variants={imageVariants}
              initial="hidden"
              whileInView="visible"
              custom={i}
              viewport={{ once: true, amount: 0.2 }}
            />
          ))}

          {/* Popular Clients chip */}
          <motion.div
            className="col-span-2 -mt-8 flex justify-end"
            variants={chipVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-2xl shadow px-4 py-2 flex items-center gap-2">
              <span className="text-xs text-gray-600">Popular Client</span>
              <div className="-space-x-2 flex">
                {[1, 2, 3, 4, 5].map((n) => (
                  <img
                    key={n}
                    src={`https://i.pravatar.cc/48?img=${n}`}
                    className="w-7 h-7 rounded-full border-2 border-white"
                    alt="client avatar"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default FoodDrinkSection;
