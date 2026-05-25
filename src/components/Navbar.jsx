import React from 'react';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-black/70 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer">
            <h1 className="text-2xl font-extrabold tracking-widest uppercase">cred</h1>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8 items-center font-semibold text-sm">
            <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">
              credit score check
            </a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">
              CRED pay
            </a>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;