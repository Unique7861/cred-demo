import React from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaApple, FaGooglePlay } from 'react-icons/fa';

const Testimonials = () => {
  const reviews = [
    {
      text: "this is a great app pays off bills securely and gives excellent cashbacks. the UI is just mind-blowing.",
      author: "aravind k."
    },
    {
      text: "smooth, fast, and highly rewarding. tracking my credit score has never been this easy.",
      author: "sneha r."
    },
    {
      text: "the best credit card bill payment app out there. the neo-pop design makes everything feel premium.",
      author: "vikram p."
    }
  ];

  return (
    <div className="py-32 px-4 md:px-8 max-w-7xl mx-auto bg-black text-white">
      
      {/* Ratings Section */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-16 mb-24">
        
        {/* App Store Rating */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center"
        >
          <h2 className="text-6xl md:text-8xl font-extrabold mb-2 flex items-center gap-4">
            4.8 <span className="text-4xl text-gray-500"><FaApple /></span>
          </h2>
          <div className="flex text-yellow-400 text-2xl mb-4">
            <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
          </div>
          <p className="text-gray-400 text-lg font-medium">app store rating</p>
        </motion.div>

        {/* Play Store Rating */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center"
        >
          <h2 className="text-6xl md:text-8xl font-extrabold mb-2 flex items-center gap-4">
            4.7 <span className="text-4xl text-gray-500"><FaGooglePlay /></span>
          </h2>
          <div className="flex text-yellow-400 text-2xl mb-4">
            <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
          </div>
          <p className="text-gray-400 text-lg font-medium">play store rating</p>
        </motion.div>

      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {reviews.map((review, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors duration-300"
          >
            <p className="text-lg text-gray-300 font-medium mb-6 leading-relaxed">
              "{review.text}"
            </p>
            <h4 className="text-white font-bold tracking-wide">- {review.author}</h4>
          </motion.div>
        ))}
      </div>

    </div>
  );
};

export default Testimonials;