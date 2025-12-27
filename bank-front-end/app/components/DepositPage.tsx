// app/components/DepositPage.tsx
import React, { useState, useEffect } from 'react';

const DepositPage = ({ show, onClose }) => {
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (!show) {
      setIsClosing(false);
    }
  }, [show]);

  if (!show && !isClosing) return null;

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
      setIsClosing(false);
      // Reset form state on close
      setAmount('');
      setError('');
      setSuccess(false);
    }, 300); // Match animation duration
  };

  const handleDeposit = async () => {
    setError('');
    setSuccess(false);
    if (!amount || parseFloat(amount) <= 0) {
      setError('Please enter a valid amount.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ type: 'deposit', amount: parseFloat(amount) }),
      });

      if (!response.ok) {
        throw new Error('Failed to deposit money.');
      }

      setSuccess(true);
      setAmount(''); // Clear amount on success
    } catch (err) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 transition-opacity duration-300 ${
        show ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div
        className={`p-6 rounded-xl backdrop-filter backdrop-blur-lg bg-gray-900 bg-opacity-40 shadow-2xl border border-opacity-20 border-purple-400 text-white transform transition-all duration-300 ease-out w-11/12 max-w-md ${
          show ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
        }`}
      >
        <h2 className="text-3xl font-extrabold text-purple-400 mb-6 text-center drop-shadow-lg">Deposit Funds</h2>
        {error && <p className="text-red-400 mb-4 text-center">{error}</p>}
        {success && <p className="text-green-400 mb-4 text-center">Deposit successful!</p>}
        <div className="mb-4">
          <label htmlFor="deposit-amount" className="block text-purple-200 text-sm font-bold mb-2">
            Amount
          </label>
          <input
            type="number"
            id="deposit-amount"
            className="w-full p-3 rounded-lg bg-gray-800 bg-opacity-70 border border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-400 text-white placeholder-purple-300 transition-all duration-300"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            disabled={loading}
            placeholder="e.g., 200.00"
          />
        </div>
        <div className="flex justify-end gap-3">
          <button
            onClick={handleClose}
            className="px-6 py-2 bg-gray-700 bg-opacity-70 text-white rounded-lg hover:bg-gray-600 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-md"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            onClick={handleDeposit}
            className="px-6 py-2 bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white font-bold rounded-lg hover:from-purple-700 hover:to-fuchsia-700 disabled:opacity-50 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg relative overflow-hidden group"
            disabled={loading}
          >
            {loading ? 'Depositing...' : 'Deposit'}
            <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 to-fuchsia-400 rounded-lg filter blur-lg opacity-75 animate-pulse-light"></div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DepositPage;