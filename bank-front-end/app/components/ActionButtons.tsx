import React, { useState, useEffect } from 'react';

const SendMoneyModal = ({ show, onClose }) => {
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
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
    }, 300); // Match animation duration
  };

  const handleSend = async () => {
    setError('');
    setSuccess(false);
    if (!amount || !recipient) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ type: 'send', amount: parseFloat(amount), recipient }),
      });

      if (!response.ok) {
        throw new Error('Failed to send money.');
      }

      setSuccess(true);
      setAmount('');
      setRecipient('');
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
        className={`p-6 rounded-xl backdrop-filter backdrop-blur-lg bg-gray-900 bg-opacity-40 shadow-2xl border border-opacity-20 border-blue-400 text-white transform transition-all duration-300 ease-out w-11/12 max-w-md ${
          show ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
        }`}
      >
        <h2 className="text-3xl font-extrabold text-blue-400 mb-6 text-center drop-shadow-lg">Send Money</h2>
        {error && <p className="text-red-400 mb-4 text-center">{error}</p>}
        {success && <p className="text-green-400 mb-4 text-center">Money sent successfully!</p>}
        <div className="mb-4">
          <label htmlFor="send-amount" className="block text-blue-200 text-sm font-bold mb-2">
            Amount
          </label>
          <input
            type="number"
            id="send-amount"
            className="w-full p-3 rounded-lg bg-gray-800 bg-opacity-70 border border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 text-white placeholder-blue-300 transition-all duration-300"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            disabled={loading}
            placeholder="e.g., 100.00"
          />
        </div>
        <div className="mb-6">
          <label htmlFor="recipient" className="block text-blue-200 text-sm font-bold mb-2">
            Recipient
          </label>
          <input
            type="text"
            id="recipient"
            className="w-full p-3 rounded-lg bg-gray-800 bg-opacity-70 border border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 text-white placeholder-blue-300 transition-all duration-300"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            disabled={loading}
            placeholder="Recipient's Username"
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
            onClick={handleSend}
            className="px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold rounded-lg hover:from-blue-700 hover:to-cyan-700 disabled:opacity-50 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg relative overflow-hidden group"
            disabled={loading}
          >
            {loading ? 'Sending...' : 'Send'}
            <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-lg filter blur-lg opacity-75 animate-pulse-light"></div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

const RequestMoneyModal = ({ show, onClose }) => {
  const [amount, setAmount] = useState('');
  const [sender, setSender] = useState('');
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
    }, 300); // Match animation duration
  };

  const handleRequest = async () => {
    setError('');
    setSuccess(false);
    if (!amount || !sender) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ type: 'request', amount: parseFloat(amount), sender }),
      });

      if (!response.ok) {
        throw new Error('Failed to request money.');
      }

      setSuccess(true);
      setAmount('');
      setSender('');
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
        className={`p-6 rounded-xl backdrop-filter backdrop-blur-lg bg-gray-900 bg-opacity-40 shadow-2xl border border-opacity-20 border-green-400 text-white transform transition-all duration-300 ease-out w-11/12 max-w-md ${
          show ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
        }`}
      >
        <h2 className="text-3xl font-extrabold text-green-400 mb-6 text-center drop-shadow-lg">Request Money</h2>
        {error && <p className="text-red-400 mb-4 text-center">{error}</p>}
        {success && <p className="text-green-400 mb-4 text-center">Money requested successfully!</p>}
        <div className="mb-4">
          <label htmlFor="request-amount" className="block text-green-200 text-sm font-bold mb-2">
            Amount
          </label>
          <input
            type="number"
            id="request-amount"
            className="w-full p-3 rounded-lg bg-gray-800 bg-opacity-70 border border-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 text-white placeholder-green-300 transition-all duration-300"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            disabled={loading}
            placeholder="e.g., 50.00"
          />
        </div>
        <div className="mb-6">
          <label htmlFor="sender" className="block text-green-200 text-sm font-bold mb-2">
            Sender
          </label>
          <input
            type="text"
            id="sender"
            className="w-full p-3 rounded-lg bg-gray-800 bg-opacity-70 border border-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 text-white placeholder-green-300 transition-all duration-300"
            value={sender}
            onChange={(e) => setSender(e.target.value)}
            disabled={loading}
            placeholder="Sender's Username"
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
            onClick={handleRequest}
            className="px-6 py-2 bg-gradient-to-r from-green-600 to-lime-600 text-white font-bold rounded-lg hover:from-green-700 hover:to-lime-700 disabled:opacity-50 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg relative overflow-hidden group"
            disabled={loading}
          >
            {loading ? 'Requesting...' : 'Request'}
            <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-400 to-lime-400 rounded-lg filter blur-lg opacity-75 animate-pulse-light"></div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

const ActionButtons = ({ onOpenDeposit }) => {
  const [showSendModal, setShowSendModal] = useState(false);
  const [showRequestModal, setShowRequestModal] = useState(false);

  const openSendModal = () => {
    setShowSendModal(true);
    setShowRequestModal(false); // Close other modal if open
  };
  const closeSendModal = () => setShowSendModal(false);

  const openRequestModal = () => {
    setShowRequestModal(true);
    setShowSendModal(false); // Close other modal if open
  };
  const closeRequestModal = () => setShowRequestModal(false);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
      <button
        onClick={openSendModal}
        className="relative flex items-center justify-center p-4 rounded-xl backdrop-filter backdrop-blur-lg bg-blue-600 bg-opacity-20 shadow-lg border border-opacity-20 border-blue-400 text-white font-bold text-lg hover:bg-opacity-30 transition-all duration-300 ease-in-out transform hover:scale-105 group overflow-hidden"
      >
        <span className="relative z-10">Send Money</span>
        <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl filter blur-xl opacity-75 animate-pulse-light"></div>
        </div>
      </button>
      <button
        onClick={openRequestModal}
        className="relative flex items-center justify-center p-4 rounded-xl backdrop-filter backdrop-blur-lg bg-green-600 bg-opacity-20 shadow-lg border border-opacity-20 border-green-400 text-white font-bold text-lg hover:bg-opacity-30 transition-all duration-300 ease-in-out transform hover:scale-105 group overflow-hidden"
      >
        <span className="relative z-10">Request Money</span>
        <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-lime-500 rounded-xl filter blur-xl opacity-75 animate-pulse-light"></div>
        </div>
      </button>
      <button
        onClick={onOpenDeposit}
        className="relative flex items-center justify-center p-4 rounded-xl backdrop-filter backdrop-blur-lg bg-purple-600 bg-opacity-20 shadow-lg border border-opacity-20 border-purple-400 text-white font-bold text-lg hover:bg-opacity-30 transition-all duration-300 ease-in-out transform hover:scale-105 group overflow-hidden"
      >
        <span className="relative z-10">Deposit Money</span>
        <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-fuchsia-500 rounded-xl filter blur-xl opacity-75 animate-pulse-light"></div>
        </div>
      </button>

      <SendMoneyModal show={showSendModal} onClose={closeSendModal} />
      <RequestMoneyModal show={showRequestModal} onClose={closeRequestModal} />
    </div>
  );
};

export default ActionButtons;