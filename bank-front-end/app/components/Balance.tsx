import React from 'react';
import CountUp from 'react-countup';

const Balance = ({ balance }) => {
  return (
    <div className="p-4 md:p-6 rounded-xl backdrop-filter backdrop-blur-lg bg-white bg-opacity-10 shadow-lg border border-opacity-20 border-white relative overflow-hidden mt-6 transition-all duration-300 ease-in-out hover:shadow-xl group">
      <h2 className="text-lg md:text-xl font-semibold text-white mb-2 relative z-10 drop-shadow">Your Balance</h2>
      <p className="text-4xl md:text-5xl font-extrabold text-white relative z-10 drop-shadow">
        $
        <CountUp
          start={0}
          end={balance}
          duration={2.75}
          decimals={2}
          separator=","
          delay={0.5}
        />
      </p>
      {/* Neon glow effect */}
      <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl filter blur-xl opacity-75 animate-pulse"></div>
      </div>
    </div>
  );
};

export default Balance;
