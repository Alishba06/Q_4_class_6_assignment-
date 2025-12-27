"use client"
import React, { useState, useEffect } from 'react';
import ActionButtons from "./components/ActionButtons";
import Balance from "./components/Balance";
import Header from "./components/Header";
import RecentTransactions from "./components/RecentTransactions";
import Authenticate from './components/authenticate';
import DepositPage from './components/DepositPage'; // Import the new DepositPage

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showDepositPage, setShowDepositPage] = useState(false); // New state for DepositPage
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBankData = async () => {
      try {
        setLoading(true);
        setError('');
        await new Promise(resolve => setTimeout(resolve, 1000));
        const fetchedBalance = 12345.67;
        const fetchedTransactions = [
          { id: 1, description: 'Starbucks', amount: -12.50, date: '2025-11-27' },
          { id: 2, description: 'Salary', amount: 2500.00, date: '2025-11-25' },
          { id: 3, description: 'Amazon', amount: -89.99, date: '2025-11-24' },
          { id: 4, description: 'Shell Gas', amount: -45.32, date: '2025-11-23' },
        ];
        setBalance(fetchedBalance);
        setTransactions(fetchedTransactions);
      } catch (err) {
        setError('Failed to fetch bank data.');
      } finally {
        setLoading(false);
      }
    };

    if (isAuthenticated && !showDepositPage) { // Only fetch data if authenticated and not showing deposit page
      fetchBankData();
    }
  }, [isAuthenticated, showDepositPage]);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const openDepositPage = () => {
    setShowDepositPage(true);
  };

  const closeDepositPage = () => {
    setShowDepositPage(false);
  };

  if (!isAuthenticated) {
    return <Authenticate onLoginSuccess={handleLoginSuccess} />;
  }

  if (loading && !showDepositPage) { // Show loading only if not showing deposit page
    return <div className="text-white text-center mt-8">Loading bank data...</div>;
  }

  if (error && !showDepositPage) { // Show error only if not showing deposit page
    return <div className="text-red-500 text-center mt-8">{error}</div>;
  }

  return (
    <div className="container mx-auto p-4">
     <Header/>
     <Balance balance={balance}/>
     <RecentTransactions transactions={transactions}/>
     <ActionButtons onOpenDeposit={openDepositPage} /> {/* Pass openDepositPage to ActionButtons */}
     {showDepositPage && <DepositPage show={showDepositPage} onClose={closeDepositPage} />}
    </div>
  )
}
