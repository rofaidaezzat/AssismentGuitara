import { Button } from "./UI/Button";
const SpecialOffersSection = () => {
  return (
    <div className="w-full">
      {/* Special Offers Section */}
      <div className="bg-emerald-50 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            Special Offers
          </span>
          <h2 className="text-3xl font-bold mt-2 mb-10">
            Special Discount for Hotel & Resort Booking
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Hotel Booking Card */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg group">
              <img
                src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80"
                alt="Hotel"
                className="w-full h-72 object-cover group-hover:scale-105 transition-transform"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-6">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Get 30% Off on Hotel Booking
                </h3>
                <Button className="w-fit bg-white text-gray-800 hover:bg-gray-100">
                  Book Now →
                </Button>
              </div>
            </div>

            {/* Resort Booking Card */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg group">
              <img
                src="https://cf.bstatic.com/xdata/images/hotel/max1024x768/565191044.jpg?k=af1b66c91df83c38015c69ab82f7dbb41e53f755ff660690b6d7bbce5555385a&o=&hp=1"
                alt="Resort"
                className="w-full h-72 object-cover group-hover:scale-105 transition-transform"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-6">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Get 35% Off on Resort Booking
                </h3>
                <Button className="w-fit bg-white text-gray-800 hover:bg-gray-100">
                  Book Now →
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialOffersSection;
