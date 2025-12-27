// app/components/authenticate.tsx
import React from 'react';

const Authenticate = ({ onLoginSuccess }) => {
  const handleLogin = () => {
    // Simulate a successful login
    console.log("Simulating login...");
    if (onLoginSuccess) {
      onLoginSuccess();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-900 to-indigo-800 text-white p-4">
      <h1 className="text-5xl font-extrabold mb-8 drop-shadow-lg">Bank Login</h1>
      <div className="bg-blue-800 p-8 rounded-xl shadow-2xl w-full max-w-md">
        <p className="text-lg text-blue-200 mb-6 text-center">
          Please log in to access your account.
        </p>
        {/* Add authentication form elements here */}
        <div className="space-y-4">
          <input 
            type="text" 
            placeholder="Username" 
            className="w-full p-3 rounded-lg bg-blue-900 border border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 text-white placeholder-blue-300"
          />
          <input 
            type="password" 
            placeholder="Password" 
            className="w-full p-3 rounded-lg bg-blue-900 border border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 text-white placeholder-blue-300"
          />
          <button 
            onClick={handleLogin} // Call handleLogin on click
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition duration-300 shadow-md"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Authenticate;

