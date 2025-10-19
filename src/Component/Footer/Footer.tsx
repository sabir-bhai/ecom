// Footer.jsx
import React from "react";
import {
  FaTwitter,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaCcVisa,
  FaCcMastercard,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 w-full overflow-hidden">
      {/* Top accent bar (gradient like your header) */}
      <div className="w-full bg-gray-400  h-[0.5px]" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand + description */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-gradient-to-r from-indigo-600 to-pink-500 text-white rounded-xl p-2 shadow-sm">
                <span className="font-bold text-lg">C</span>
              </div>
              <div>
                <h3 className="text-xl font-extrabold">MyShop</h3>
                <p className="text-sm text-gray-500">
                  Modern electronics & lifestyle store
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-6">
              Curated products, fast shipping and secure checkout. Join
              thousands of happy customers.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="#"
                className="p-2 rounded-lg bg-gray-100 hover:bg-gray-50 shadow-sm"
              >
                <FaFacebookF className="w-4 h-4 text-gray-700" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-gray-100 hover:bg-gray-50 shadow-sm"
              >
                <FaTwitter className="w-4 h-4 text-gray-700" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-gray-100 hover:bg-gray-50 shadow-sm"
              >
                <FaInstagram className="w-4 h-4 text-gray-700" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-gray-100 hover:bg-gray-50 shadow-sm"
              >
                <FaLinkedinIn className="w-4 h-4 text-gray-700" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-5 grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs text-gray-400 tracking-wider uppercase mb-3">
                Shop
              </h4>
              <ul className="space-y-2">
                <li>
                  <a
                    className="text-sm text-gray-700 hover:text-indigo-600"
                    href="#"
                  >
                    Electronics
                  </a>
                </li>
                <li>
                  <a
                    className="text-sm text-gray-700 hover:text-indigo-600"
                    href="#"
                  >
                    Top Deals
                  </a>
                </li>
                <li>
                  <a
                    className="text-sm text-gray-700 hover:text-indigo-600"
                    href="#"
                  >
                    New Arrivals
                  </a>
                </li>
                <li>
                  <a
                    className="text-sm text-gray-700 hover:text-indigo-600"
                    href="#"
                  >
                    Gift Cards
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs text-gray-400 tracking-wider uppercase mb-3">
                Support
              </h4>
              <ul className="space-y-2">
                <li>
                  <a
                    className="text-sm text-gray-700 hover:text-indigo-600"
                    href="#"
                  >
                    Help Center
                  </a>
                </li>
                <li>
                  <a
                    className="text-sm text-gray-700 hover:text-indigo-600"
                    href="#"
                  >
                    Shipping
                  </a>
                </li>
                <li>
                  <a
                    className="text-sm text-gray-700 hover:text-indigo-600"
                    href="#"
                  >
                    Returns
                  </a>
                </li>
                <li>
                  <a
                    className="text-sm text-gray-700 hover:text-indigo-600"
                    href="#"
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-3">
            <h4 className="text-xs text-gray-400 tracking-wider uppercase mb-3">
              Stay in the loop
            </h4>
            <p className="text-sm text-gray-600 mb-4">
              Sign up for exclusive deals, early access and product drops.
            </p>

            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
              <button
                type="submit"
                className="px-4 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold shadow-md hover:from-purple-500 hover:to-indigo-500 transition"
              >
                Subscribe
              </button>
            </form>

            <div className="mt-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <FaCcVisa className="w-6 h-6" />
                <FaCcMastercard className="w-6 h-6" />
                {/* Add other payment icons if you like */}
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} MyShop. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-sm">
            <a className="text-gray-500 hover:text-indigo-600" href="#">
              Privacy
            </a>
            <span className="text-gray-300">|</span>
            <a className="text-gray-500 hover:text-indigo-600" href="#">
              Terms
            </a>
            <span className="text-gray-300">|</span>
            <a className="text-gray-500 hover:text-indigo-600" href="#">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
