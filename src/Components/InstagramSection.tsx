import React from "react";

const InstagramSection = () => {
  return (
    <div className="w-full">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        {[
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=600&q=80",
        ].map((img, i) => (
          <div key={i} className="relative group">
            <img
              src={img}
              alt="Instagram"
              className="w-full h-60 object-cover"
            />
            {/* Middle Overlay for Center Image */}
            {i === 2 && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-white text-center">
                <div>
                  <p className="text-sm uppercase tracking-widest">
                    Follow Our
                  </p>
                  <h3 className="text-xl font-bold">Instagram</h3>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default InstagramSection;
