import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
const HotelFooter = () => {
  return (
    <footer className="bg-neutral-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo & Info */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Flixyland</h2>
          <p className="mb-6 text-sm leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi natus
            delectus harum eligendi voluptas! Cumque vero suscipit harum quae.
          </p>
          <div className="flex space-x-3">
            {[Facebook, Instagram, Linkedin, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 flex items-center justify-center rounded bg-neutral-800 hover:bg-emerald-600 transition-colors"
              >
                <span className="sr-only">{Icon.name}</span>
                <Icon className="w-4 h-4 text-white" />
              </a>
            ))}
          </div>
        </div>

        {/* Explore */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-5">Explore</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="#" className="hover:text-emerald-500">
                About Hotel
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-emerald-500">
                Pricing
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-emerald-500">
                Hotel News
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-emerald-500">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-5">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li>📞 +1 987 654 3210</li>
            <li>✉️ info@flixyland.com</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-5">Newsletter</h3>
          <form className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded bg-neutral-800 text-sm text-gray-200 focus:outline-none"
            />
            <button className="bg-emerald-600 px-4 py-2 rounded text-white text-sm hover:bg-emerald-700">
              →
            </button>
          </form>
          <p className="text-xs text-gray-400 mt-3">
            Sign up to get latest updates and policies
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-700 py-6 text-center text-sm text-gray-500">
        © 2024 Flixyland. All rights reserved. | Terms & Conditions | Privacy
        Policy
      </div>
    </footer>
  );
};

export default HotelFooter;
