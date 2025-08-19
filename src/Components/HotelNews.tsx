import { Button } from "./UI/Button";

const HotelNews = () => {
  return (
    <div className="bg-emerald-50 py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <span className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
          Hotel News
        </span>
        <h2 className="text-3xl font-bold mt-2 mb-12">
          Get More Update For Flixyland
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {[
            {
              title: "Most Expensive Hotel Rooms in New York",
              discription:
                "Discover the luxury and extravagance of New York's most expensive hotel rooms, where opulence meets comfort.",
              date: "Sunday, 15 May, 2023",
              img: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=800&q=80",
            },
            {
              title: "Our New Miami Beach Hotel is Open Now for Booking",
              discription:
                "Experience the sun-soaked luxury of our newly opened Miami Beach hotel, where relaxation meets elegance.",
              date: "Sunday, 15 May, 2023",
              img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
            },
            {
              title: "Guests Offers Exclusive Facilities to Services",
              discription:
                "Experience the sun-soaked luxury of our newly opened Miami Beach hotel, where relaxation meets elegance.",
              date: "Sunday, 15 May, 2023",
              img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
            },
          ].map((news, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow overflow-hidden group"
            >
              <div className="relative">
                <img
                  src={news.img}
                  alt={news.title}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform"
                />
                <span className="absolute top-4 left-4 bg-emerald-600 text-white text-xs font-semibold px-3 py-1 rounded">
                  Hotel
                </span>
              </div>
              <div className="p-5">
                <p className="text-xs text-gray-500 mb-2">{news.date}</p>
                <h3 className="text-lg font-semibold mb-3">{news.title}</h3>
                <p className="text-gray-600 mb-4">{news.discription}</p>
                <Button className="bg-emerald-700 hover:bg-emerald-800">
                  Read More →
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HotelNews;
