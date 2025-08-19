import { Star } from "lucide-react";
import React from "react";

const TestimonialsSection = () => {
  return (
    <div className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Hotel Lobby Image */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
            alt="Lobby"
            className="rounded-2xl shadow-lg w-full h-[420px] object-cover"
          />
          {/* Small Overlay Image */}
          <div className="absolute bottom-6 right-1">
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80"
              alt="Pool"
              className="w-48 h-32 rounded-2xl shadow-lg object-cover border-4 border-white"
            />
          </div>
        </div>

        {/* Testimonial Content */}
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            Testimonial
          </span>
          <h2 className="text-3xl font-bold mt-2 mb-8">
            Amazing Feedback Say About Services
          </h2>

          <div className="bg-emerald-50 rounded-2xl p-6 shadow-sm">
            <div className="flex gap-1 text-yellow-500 mb-4">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <p className="text-gray-700 mb-6 italic">
              “Special treat to dine, it was wow experience food was really
              delicious! Outstanding dinner made by Master chef, food experience
              was unforgettable!”
            </p>

            <div className="flex items-center gap-3">
              <img
                src="https://i.pravatar.cc/100?img=11"
                alt="Customer"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold">Bella Andrew</p>
                <p className="text-sm text-gray-500">Customer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsSection;
