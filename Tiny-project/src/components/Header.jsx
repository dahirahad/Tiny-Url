import React, { useState } from 'react';

const Header = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    return (
        <header className="relative z-20 bg-[#1e3a5f] w-full">
            <div className="flex items-center justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Logo Section */}
                <div className=" flex items-center   h-24">
                     <h1 className="text-white text-3xl font-bold " style={{ letterSpacing: '0.15em' }}>TINYURL</h1>
                </div>

                {/* Navigation Section */}
                <div className="flex items-center space-x-4">
                    {/* Help Icon Placeholder */}
                    <a href="#" className="text-white">
                        <div className="bg-[#299fcb] rounded-full h-9 w-9 flex items-center justify-center hover:bg-[#238ab3] transition-colors">
                            <span className="font-bold text-xl">?</span>
                        </div>
                    </a>
                    
                    {/* Navigation Links Container */}
                    <nav className="bg-[#299fcb] flex items-center space-x-6 text-white font-medium text-base py-3 px-6 ">
                        <a href="#" className="hover:underline">My URLs</a>
                        <a href="#" className="hover:underline">Plans</a>
                        <a href="#" className="hover:underline">Blog</a>
                        
                        {/* Features Dropdown */}
                        <div 
                            className="relative"
                            onMouseEnter={() => setIsDropdownOpen(true)}
                            onMouseLeave={() => setIsDropdownOpen(false)}
                        >
                            <button className="flex items-center hover:underline focus:outline-none">
                                <span>Features</span>
                                <span className="ml-1">▼</span>
                            </button>
                            
                            {/* Dropdown Menu */}
                            {isDropdownOpen && (
                                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-10">
                                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Link Shortening</a>
                                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Custom URLs</a>
                                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Analytics</a>
                                </div>
                            )}
                        </div>
                        
                        <a href="#" className="hover:underline">Sign Up</a>
                        <a href="#" className="hover:underline">Sign In</a>
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;