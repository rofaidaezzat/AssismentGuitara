import { Play } from "lucide-react";
import React from "react";

const VideoBanner = () => {
  return (
    <div className="relative mt-16">
      <img
        src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1600&q=80"
        alt="Restaurant"
        className="w-full h-80 object-cover"
      />
      <div className="absolute inset-0 bg-black/30" />
      <button
        aria-label="Play video"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-lg"
      >
        <Play className="w-7 h-7" />
      </button>
    </div>
  );
};

export default VideoBanner;
