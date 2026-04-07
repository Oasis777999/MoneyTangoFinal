import { Link } from "react-router-dom";
import { TrendingUp, Mail, Phone, MapPin } from "lucide-react";
import logo from "../../public/logo.png";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              {/* <TrendingUp className="h-8 w-8 text-emerald-500" /> */}
              <img
                src={logo}
                alt="MoneyTango Logo"
                className="h-9 w-9 object-contain"
              />
              <span className="text-2xl font-bold text-white">
                Money<span className="text-emerald-500">Tango</span>
              </span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Your trusted partner for all financial needs. We provide
              comprehensive loan solutions to help you achieve your dreams and
              grow your business.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="hover:text-emerald-500 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="hover:text-emerald-500 transition-colors"
                >
                  Loan Products
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-emerald-500 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-emerald-500 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm">
                  Shop No. 4 Sunil Terrace, <br /> Ganj Golai, Latur, <br />
                  India - 413512
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                <span className="text-sm">
                  +91 8698219711 <br /> +91 9067177444{" "}
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                <span className="text-sm">info@moneytango.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} MoneyTango. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
