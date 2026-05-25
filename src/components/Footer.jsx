import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
        
        {/* Logo & Copyright */}
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-extrabold tracking-widest uppercase mb-4 text-white">cred</h2>
          <p className="text-gray-500 text-sm font-medium">
            © {new Date().getFullYear()} CRED Clone. All rights reserved.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center md:justify-end gap-6 text-sm font-bold text-gray-400">
          <a href="#" className="hover:text-white transition-colors duration-300">About</a>
          <a href="#" className="hover:text-white transition-colors duration-300">Careers</a>
          <a href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors duration-300">Terms & Conditions</a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;