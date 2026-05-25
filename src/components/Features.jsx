import React from 'react';
import { FaCreditCard, FaGift, FaChartLine, FaQrcode } from 'react-icons/fa';

const Features = () => {
  const featuresList = [
    {
      title: "credit card payments",
      desc: "pay your credit card bills on time and get rewarded with CRED coins.",
      icon: <FaCreditCard className="text-4xl mb-4 text-white" />
    },
    {
      title: "CRED rewards",
      desc: "claim exclusive rewards, jackpots and cashbacks from premium brands.",
      icon: <FaGift className="text-4xl mb-4 text-white" />
    },
    {
      title: "credit score check",
      desc: "track your credit score for free in seconds and get detailed insights.",
      icon: <FaChartLine className="text-4xl mb-4 text-white" />
    },
    {
      title: "UPI payments",
      desc: "scan any QR and pay securely using CRED pay UPI.",
      icon: <FaQrcode className="text-4xl mb-4 text-white" />
    }
  ];

  return (
    <div className="py-32 px-4 md:px-8 max-w-7xl mx-auto bg-black text-white">
      
      <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center">
        upgrade your life.
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {featuresList.map((feature, index) => (
          <div 
            key={index}
            className="bg-zinc-900 p-8 rounded-2xl border-2 border-white 
                       shadow-[8px_8px_0px_#ffffff] 
                       hover:shadow-[4px_4px_0px_#ffffff] hover:translate-x-[4px] hover:translate-y-[4px] 
                       transition-all duration-300 cursor-pointer"
          >
            {feature.icon}
            <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
            <p className="text-gray-400 font-medium text-lg leading-relaxed">
              {feature.desc}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Features;