import React from "react";

const SlantedMarquee = () => {
  const items = [
    "Luxury Hotel",
    "Hotel & Resort",
    "Holiday Booking",
    "Relax & Enjoy",
    "Guest Service",
  ];

  return (
    <div className="relative overflow-hidden bg-gray-100 py-16">
      {/* Green Marquee */}
      <div className="rotate-[-5deg] mb-4">
        <div className="flex animate-marquee whitespace-nowrap bg-emerald-700 py-4">
          {items.concat(items).map((text, i) => (
            <span
              key={i}
              className="mx-8 text-white text-2xl font-bold tracking-wide"
            >
              {text} ✦
            </span>
          ))}
        </div>
      </div>

      {/* Black Marquee */}
      <div className="rotate-[5deg] -mt-6">
        <div className="flex animate-marquee2 whitespace-nowrap bg-gray-900 py-4">
          {items.concat(items).map((text, i) => (
            <span
              key={i}
              className="mx-8 text-gray-300 text-2xl font-bold tracking-wide"
            >
              {text} ✦
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SlantedMarquee;
