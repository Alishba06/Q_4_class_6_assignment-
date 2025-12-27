import React from 'react';

const RecentTransactions = ({ transactions }) => {
  return (
    <div className="p-4 md:p-6 rounded-xl backdrop-filter backdrop-blur-lg bg-white bg-opacity-10 shadow-lg border border-opacity-20 border-white relative overflow-hidden mt-6 transition-all duration-300 ease-in-out group">
      <h2 className="text-xl md:text-2xl font-extrabold text-white mb-6 relative z-10 drop-shadow">Recent Transactions</h2>
      <ul>
        {transactions.map((transaction) => (
          <li
            key={transaction.id}
            className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 px-3 mb-3 rounded-lg bg-gray-800 bg-opacity-40 hover:bg-opacity-60 transition-all duration-300 ease-in-out border border-gray-700 hover:border-blue-500 relative overflow-hidden group-item"
          >
            <div className="flex-grow mb-2 sm:mb-0">
              <p className="font-semibold text-white text-lg drop-shadow">{transaction.description}</p>
              <p className="text-sm text-gray-400">{transaction.date}</p>
            </div>
            <p
              className={`font-extrabold text-xl ${
                transaction.amount > 0 ? 'text-green-400' : 'text-red-400'
              } drop-shadow`}
            >
              {transaction.amount > 0 ? '+' : ''}${transaction.amount.toFixed(2)}
            </p>
            {/* Subtle neon highlight on hover */}
            <div className="absolute inset-0 z-0 opacity-0 group-item-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg filter blur opacity-25"></div>
            </div>
          </li>
        ))}
      </ul>
      {/* Neon glow effect for container */}
      <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl filter blur-xl opacity-75 animate-pulse-light"></div>
      </div>
    </div>  );
};

export default RecentTransactions;
