import React from 'react';

const Hero = () => {
  return (
    // Main container for the hero section with relative positioning for the background element
    <div className="relative w-full bg-[#0b4a6f] overflow-hidden">
      {/* This div creates the large, swooping teal background shape */}
      <div 
        className="absolute bottom-0 right-0 transform translate-x-1/4 translate-y-1/4 opacity-60"
        style={{
            width: '150%',
            paddingBottom: '150%',
            backgroundColor: '#157a8a',
            borderRadius: '50%',
        }}
      ></div>

      {/* Main content wrapper with padding and max-width */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12 items-start">
          
          {/* Left Column: URL Shortener Form Card */}
          <div className="bg-white text-gray-800 p-8 rounded-xl shadow-2xl">
            <form>
              {/* Section 1: Shorten URL */}
              <div className="mb-6">
                <h2 className="text-lg font-semibold flex items-center mb-3">
                  <span className="mr-2 text-blue-600">[icon]</span> {/* Icon Placeholder */}
                  Shorten a long URL
                </h2>
                <input
                  type="url"
                  placeholder="Enter long link here"
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Section 2: Customize Link */}
              <div className="mb-6">
                <h2 className="text-lg font-semibold flex items-center mb-3">
                  <span className="mr-2 text-blue-600">[icon]</span> {/* Icon Placeholder */}
                  Customize your link
                </h2>
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative sm:w-2/5">
                    <select className="w-full p-3 border border-gray-300 rounded-md appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>tinyurl.com</option>
                      <option>other.com</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                  </div>
                  <input
                    type="text"
                    placeholder="Enter alias"
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Section 3: Success/Provider Info */}
              <div className="flex justify-between items-center border border-gray-200 rounded-md p-3 my-6">
                <div className="flex items-center">
                    <span className="text-green-500 font-bold text-xl mr-2">✓</span>
                    <span className="text-gray-700">Success!</span>
                </div>
                <div className="text-right">
                    <div className="font-bold text-xs text-gray-600">PROVIDER</div>
                    <div className="text-xs text-gray-500">Privacy • Terms</div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#28a745] text-white font-bold py-4 px-4 rounded-md hover:bg-green-700 transition-colors text-lg shadow-md"
              >
                Shorten URL
              </button>
            </form>
          </div>

          {/* Right Column: Promotional Text */}
          <div className="text-white text-left pt-4">
            <h1 className="text-5xl font-extrabold mb-4">The Original URL Shortener</h1>
            <p className="text-xl text-gray-200 mb-6">Create shorter URLs with TinyURL.</p>
            <p className="text-lg text-gray-200 mb-8">
              Want more out of your link shortener? Track link analytics, use branded domains for fully custom links, and manage your links with our paid plans.
            </p>
            
            {/* Action Buttons */}
            <div className="flex items-center gap-4 mb-10">
              <button className="border-2 border-white text-white font-bold py-3 rounded-md hover:bg-white hover:text-[#0b4a6f] transition-colors w-44">
                View Plans
              </button>
              <button className="bg-white text-[#0b4a6f] font-bold py-3 rounded-md hover:bg-gray-200 transition-colors w-44">
                Create Free Account
              </button>
            </div>

            {/* Features List */}
            <div>
                <p className="text-lg text-gray-200 mb-4">TinyURL plans include:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-gray-200 text-base">
                    <div className="flex items-center"><span className="mr-2">[i]</span>Detailed Link Analytics</div>
                    <div className="flex items-center"><span className="mr-2">[i]</span>Bulk Short URLs</div>
                    <div className="flex items-center"><span className="mr-2">[i]</span>Fully Branded Domains</div>
                    <div className="flex items-center"><span className="mr-2">[i]</span>Link Management Features</div>
                </div>
            </div>
          </div>
        </div>

        {/* Footer Text */}
        <div className="max-w-7xl mx-auto mt-12 text-left">
            <p className="text-xs text-gray-300">
                By clicking Shorten URL, I agree to the <a href="#" className="underline">Terms of Service</a>, <a href="#" className="underline">Privacy Policy</a> and Use of Cookies.
            </p>
        </div>
      </main>
    </div>
  );
};

export default Hero;