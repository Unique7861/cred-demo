import React from 'react';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaLock } from 'react-icons/fa';

const SecuritySection = () => {
  return (
    <div className="py-32 px-4 md:px-8 max-w-7xl mx-auto bg-black text-white">
      
      {/* Background Graphic / Layout */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.2 }}
        className="bg-zinc-900 rounded-[3rem] p-10 md:p-20 flex flex-col md:flex-row items-center justify-between border border-white/5"
      >
        
        {/* Text Content */}
        <div className="md:w-1/2 mb-12 md:mb-0">
          <h2 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            security first. <br/> and second.
          </h2>
          <p className="text-xl text-gray-400 font-medium mb-8 max-w-lg">
            what’s yours remains only yours. there’s no room for mistakes because we didn’t leave any.
          </p>
          <button className="bg-white text-black px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-200 transition-colors duration-300">
            Know More
          </button>
        </div>

        {/* Security Feature Cards */}
        <div className="md:w-1/2 flex flex-col gap-6 w-full">
          <div className="bg-black/50 p-6 rounded-2xl border border-white/10 flex items-center gap-6">
            <FaShieldAlt className="text-4xl text-gray-300" />
            <div>
              <h4 className="text-xl font-bold mb-1">100% secure</h4>
              <p className="text-gray-500">all transactions are encrypted and secured.</p>
            </div>
          </div>
          
          <div className="bg-black/50 p-6 rounded-2xl border border-white/10 flex items-center gap-6">
            <FaLock className="text-4xl text-gray-300" />
            <div>
              <h4 className="text-xl font-bold mb-1">data protection</h4>
              <p className="text-gray-500">your data is never shared with third parties.</p>
            </div>
          </div>
        </div>

      </motion.div>
    </div>
  );
};

export default SecuritySection;