import React from "react";
import { Button } from "./UI/button";
import { Card, CardContent } from "./UI/card";
import { Dumbbell, HeartPulse, ShowerHead, Waves } from "lucide-react";

type IconType = React.ComponentType<{ className?: string }>;

interface ServiceProps {
  title: string;
  desc: string;
  Icon: IconType;
  active?: boolean;
  bgImage?: string; // خلفية صورة اختيارية
}

const ServiceCard: React.FC<ServiceProps> = ({
  title,
  desc,
  Icon,
  active,
  bgImage,
}) => (
  <Card
    className={`rounded-2xl shadow-sm border-0 relative overflow-hidden ${
      active && !bgImage
        ? "bg-emerald-700 text-white"
        : "bg-white text-gray-800"
    }`}
    style={
      bgImage
        ? {
            backgroundImage: `url(${bgImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            color: "white",
          }
        : {}
    }
  >
    {/* لو الصورة غامقة ممكن نضيف overlay شفاف */}
    {bgImage && <div className="absolute inset-0 bg-black/40 rounded-2xl" />}

    <CardContent className="p-5 relative z-10">
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${
          active && !bgImage
            ? "bg-white/15"
            : bgImage
            ? "bg-white/20"
            : "bg-emerald-50 text-emerald-700"
        }`}
      >
        <Icon className="w-6 h-6" />
      </div>
      <h3
        className={`text-lg font-semibold mb-1 ${
          active || bgImage ? "text-white" : "text-gray-900"
        }`}
      >
        {title}
      </h3>
      <p
        className={`text-sm leading-relaxed ${
          active || bgImage ? "text-gray-100" : "text-gray-600"
        }`}
      >
        {desc}
      </p>
    </CardContent>
  </Card>
);

const ServicesSection = () => {
  return (
    <div className="max-w-6xl mx-auto mt-24 px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
      <div>
        <span className="text-xs font-semibold tracking-wide uppercase text-emerald-700">
          Hotel Services
        </span>
        <h2 className="text-3xl font-bold mt-2 mb-4">
          Get The Best Hotel Fixyland Services
        </h2>
        <p className="text-gray-600 mb-6 max-w-md">
          Nulla vitae eu nunc. Morbi quis purus convallis, fermentum magna
          volutpat dignissim sodales. Nunc quam ex mauris, egestas enim eros
          vulputate, mattis nulla vitae nunc.
        </p>
        <Button className="bg-emerald-700 hover:bg-emerald-800">
          View All
        </Button>

        <div className="mt-8 text-sm text-gray-500 flex flex-wrap items-center gap-2">
          <span>Call us Today: (+1) 987 654 3210</span>
          <span className="opacity-50">•</span>
          <span>Email us: info@domain.com</span>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <ServiceCard
          title="Fitness Center"
          desc="Cras enim proin digni orci donec coetur adipiscing congue."
          Icon={Dumbbell}
          bgImage="https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=800" // صورة خلفية
        />
        <ServiceCard
          title="Jacuzzi"
          desc="Orci congue adipiscing risus nunc dolor sit amet."
          Icon={ShowerHead}
        />
        <ServiceCard
          title="Swimming Pool"
          desc="Enim proin digni orci donec coetur adipiscing."
          Icon={Waves}
        />
        <ServiceCard
          title="SPA Treatments"
          desc="Morbi congue risus ac cursus. Etiam at convallis."
          Icon={HeartPulse}
        />
      </div>
    </div>
  );
};

export default ServicesSection;
