"use client";

import { useState } from 'react';

export function FindArtisanSection() {
  const [postcode, setPostcode] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle postcode search logic here
    console.log('Searching for artisans near:', postcode);
  };

  return (
    <section className="bg-[#1a4d2e] text-white py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl mb-12 font-light tracking-wide text-center">
          Find your nearest artisan
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Postcode Input Section */}
          <div className="flex flex-col justify-center">
            <h3 className="text-2xl mb-6 font-light tracking-wide">
              Enter your location
            </h3>
            <p className="mb-8 text-gray-200 font-light leading-relaxed">
              Discover skilled artisans in your area who can help with all your mending needs. 
              Simply enter your postcode to get started.
            </p>
            
            <form onSubmit={handleSearch} className="space-y-4">
              <div>
                <label htmlFor="postcode" className="block mb-2 text-sm tracking-wide uppercase">
                  Postcode
                </label>
                <input
                  type="text"
                  id="postcode"
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value)}
                  placeholder="Enter your postcode"
                  className="w-full px-4 py-3 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                />
              </div>
              <button
                type="submit"
                className="w-full md:w-auto bg-white text-[#1a4d2e] px-8 py-3 hover:bg-gray-200 transition-colors font-light tracking-wide"
              >
                Search Artisans
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-white/20">
              <p className="text-sm text-gray-300 font-light">
                Not sure what you need? <a href="#contact" className="underline hover:text-white">Contact us</a> and 
                we'll help you find the perfect artisan for your project.
              </p>
            </div>
          </div>

          {/* Google Maps Section */}
          <div className="bg-gray-200 rounded-sm overflow-hidden shadow-lg h-[500px]">
            <iframe
              title="Find Artisans Near You"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.5426779417294!2d-0.12775548422799895!3d51.50735197963595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604b900d26973%3A0x4291f3172409ea92!2slastminute.com%20London%20Eye!5e0!3m2!1sen!2suk!4v1647890123456!5m2!1sen!2suk"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}