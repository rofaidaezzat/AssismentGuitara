import React, { useState } from "react";

const heroImage =
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2000&auto=format&fit=crop";

import { Input } from "./UI/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@radix-ui/react-select";
import { Button } from "./UI/button";
import { ArrowUpRight } from "lucide-react";

interface HeroSectionProps {
  onSearch?: (searchData: any) => void;
  onBookNow?: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onSearch, onBookNow }) => {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("");
  const [rooms, setRooms] = useState("");

  const handleSearch = () => {
    if (onSearch) {
      onSearch({ checkIn, checkOut, guests, rooms });
    }
  };

  return (
    <section className="relative items-center justify-center w-full  ">
      <header className=" shadow-card relative z-50 mb-8">
        <div className="w-full px-4 sm:px-6 ">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center">
              <div className="text-2xl font-bold text-hotel-green">
                ✨ Playland
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a
                href="#home"
                className="text-white hover:text-hotel-green transition-colors"
              >
                Home
              </a>
              <a
                href="#rooms"
                className="text-white hover:text-hotel-green transition-colors"
              >
                Rooms
              </a>
              <a
                href="#amenities"
                className="text-white hover:text-hotel-green transition-colors"
              >
                Amenities
              </a>
              <a
                href="#about"
                className="text-white hover:text-hotel-green transition-colors"
              >
                About
              </a>
              <a
                href="#contact"
                className="text-white hover:text-hotel-green transition-colors"
              >
                Contact
              </a>
            </nav>

            {/* Book Now Button */}
            <div className="flex items-center space-x-4">
              <Button
                variant="luxury"
                onClick={onBookNow}
                className="hidden sm:inline-flex text-lg px-6 py-3 bg-amber-300 text-black"
              >
                Book Your Stay <ArrowUpRight size={25} width={20} height={20} />
              </Button>

              {/* Mobile menu button */}
              <button className="md:hidden p-2">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-overlay"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white w-full px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          Book With Best
          <br />
          <span className="text-hotel-gold">Luxury Hotel</span>
        </h1>

        <p className="text-xl md:text-2xl mb-12 opacity-90 max-w-2xl mx-auto">
          Experience unparalleled luxury and comfort in our world-class hotel
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button variant="gold" size="lg" className="text-lg px-8 py-4">
            Explor Now
          </Button>
          <Button
            variant="luxury"
            size="lg"
            className="text-lg px-8 py-4 bg-white/10 backdrop-blur-sm"
          >
            Take Tour
          </Button>
        </div>

        {/* Booking Form */}
        <div className="flex justify-end mt-12 ">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
              {/* Check In */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Check In</label>
                <Input
                  type="date"
                  value={checkIn}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setCheckIn(e.target.value)
                  }
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
                />
              </div>

              {/* Check Out */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Check Out</label>
                <Input
                  type="date"
                  value={checkOut}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setCheckOut(e.target.value)
                  }
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
                />
              </div>

              {/* Guests */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Guests</label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full rounded-md bg-white/20 border border-white/30 text-white px-3 py-2"
                >
                  <option value="" disabled>
                    Select guests
                  </option>
                  <option value="1" className="text-black">
                    1 Guest
                  </option>
                  <option value="2" className="text-black">
                    2 Guests
                  </option>
                  <option value="3" className="text-black">
                    3 Guests
                  </option>
                  <option value="4" className="text-black">
                    4 Guests
                  </option>
                  <option value="5+" className="text-black">
                    5+ Guests
                  </option>
                </select>
              </div>

              {/* Rooms */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Rooms</label>
                <select
                  value={rooms}
                  onChange={(e) => setRooms(e.target.value)}
                  className="w-full rounded-md bg-white/20 border border-white/30 text-white px-3 py-2"
                >
                  <option value="" disabled>
                    Select rooms
                  </option>
                  <option value="1" className="text-black">
                    1 Room
                  </option>
                  <option value="2" className="text-black">
                    2 Rooms
                  </option>
                  <option value="3" className="text-black">
                    3 Rooms
                  </option>
                  <option value="4+" className="text-black">
                    4+ Rooms
                  </option>
                </select>
              </div>

              {/* Search Button */}
              <Button
                variant="gold"
                size="lg"
                onClick={handleSearch}
                className="w-full"
              >
                Search
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
