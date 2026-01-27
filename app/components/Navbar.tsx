"use client";

import { useState } from 'react';

export function Navbar() {
  const [showServicesDropdown, setShowServicesDropdown] = useState(false);

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      <div className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          {/* Left Menu Items */}
          <div className="flex items-center gap-8">
            <a href="/mission" className="text-white hover:text-gray-300 transition-colors">
              Mission
            </a>
            <a href="#how-it-works" className="text-white hover:text-gray-300 transition-colors">
              How it works
            </a>
          </div>

          {/* Logo in Center */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <div className="text-white text-2xl font-light tracking-wider">
              <a href='/'>LOGO</a>
            </div>
          </div>

          {/* Right Menu Items */}
          <div className="flex items-center gap-8">
            <div 
              className="relative"
              onMouseEnter={() => setShowServicesDropdown(true)}
              onMouseLeave={() => setShowServicesDropdown(false)}
            >
              <button className="text-white hover:text-gray-300 transition-colors">
                Services
              </button>
              {showServicesDropdown && (
                <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 bg-white shadow-lg rounded-sm min-w-[160px]">
                  <a 
                    href="/for-businesses" 
                    className="block px-6 py-3 text-gray-800 hover:bg-gray-100 transition-colors"
                  >
                    For businesses
                  </a>
                  <a 
                    href="/for-creators" 
                    className="block px-6 py-3 text-gray-800 hover:bg-gray-100 transition-colors"
                  >
                    For creators
                  </a>
                </div>
              )}
            </div>
            <a href="/contact-us" className="text-white hover:text-gray-300 transition-colors">
              Contact us
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}