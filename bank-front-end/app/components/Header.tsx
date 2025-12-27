import React from 'react';

const Header = () => {
  return (
    <header className="flex justify-between items-center px-4 py-3 md:px-8 md:py-4 text-white backdrop-filter backdrop-blur-lg bg-white bg-opacity-10 rounded-xl shadow-lg border border-opacity-20 border-white relative overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl group">
      <div className="relative z-10">
        <h1 className="text-2xl md:text-4xl font-extrabold text-white drop-shadow-md tracking-wider">
          <span className="text-blue-400 group-hover:text-blue-300 transition-colors duration-300">4D</span>{' '}
          <span className="text-blue-200 group-hover:text-blue-100 transition-colors duration-300">Bank</span>
        </h1>
      </div>
      <div className="relative z-10 text-lg md:text-xl font-semibold text-blue-300 group-hover:text-blue-200 transition-colors duration-300 cursor-pointer hover:underline">
        Connent Wallet
      </div>
      {/* Neon glow effect */}
      <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl filter blur-xl opacity-75 animate-pulse"></div>
      </div>
    </header>
  );
};

export default Header;
