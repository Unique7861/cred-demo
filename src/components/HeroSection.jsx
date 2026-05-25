import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <div className="flex flex-col justify-center items-center h-[calc(100vh-80px)] text-center px-4 overflow-hidden">
      
      {/* Animated Heading */}
      <motion.h1 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-6 leading-tight tracking-tight"
      >
        rewards for paying <br /> credit card bills.
      </motion.h1>
      
      {/* Animated Sub Heading */}
      <motion.p 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="text-lg md:text-2xl text-gray-300 mb-12 font-semibold max-w-2xl"
      >
        join 9M+ members who win rewards and cashbacks everyday
      </motion.p>
      
      {/* Animated Button */}
      <motion.button 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
        className="bg-white text-black px-12 py-4 rounded-full text-lg md:text-xl font-bold hover:bg-gray-200 transition-transform duration-300"
      >
        Download CRED
      </motion.button>
      
    </div>
  );
};

export default HeroSection;