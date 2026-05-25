import React from 'react';
import { motion } from 'framer-motion';

const AboutSection = () => {
  return (
    <div className="py-32 px-4 md:px-8 max-w-7xl mx-auto bg-black text-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Animated Text Content (Left Side) */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            feel special <br/> more often.
          </h2>
          <p className="text-lg md:text-xl text-gray-400 mb-8 font-medium">
            exclusive rewards for paying your bills on time. experience the thrill of making that payment, every time.
          </p>
          <h3 className="text-2xl font-bold mb-4">a members-only club.</h3>
          <p className="text-gray-400 font-medium">
            CRED is a trusted community of creditworthy individuals. join the club to unlock an experience of a lifetime.
          </p>
        </motion.div>

        {/* Animated Visual/Card (Right Side) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          className="w-full h-[400px] md:h-[500px] bg-gradient-to-br from-gray-900 to-black rounded-3xl border border-gray-800 shadow-2xl flex items-center justify-center relative overflow-hidden"
        >
          {/* Glassmorphism Circle for decoration */}
          <div className="absolute w-64 h-64 bg-white/5 rounded-full blur-3xl -top-10 -left-10"></div>
          <span className="text-gray-600 font-bold text-xl tracking-widest z-10">[ PREMIUM VISUAL ]</span>
        </motion.div>

      </div>
    </div>
  );
};

export default AboutSection;