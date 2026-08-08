import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Form from './components/Form';
import TransactionList from './components/TransactionList';
import Chart from './components/Chart';
import Login from './components/Login';
import Register from './components/Register';
import { useAuth } from './context/AuthContext';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { FaWallet, FaArrowUp, FaArrowDown, FaSignOutAlt } from 'react-icons/fa';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  return children;
};

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const { logout } = useAuth();

  const fetchTransactions = async () => {
    try {
      const res = await axios.get('/all');
      setTransactions(res.data);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const totals = transactions.reduce((acc, current) => {
    if (current.type === 'income') acc.income += current.amount;
    else acc.expense += current.amount;
    return acc;
  }, { income: 0, expense: 0 });

  const balance = totals.income - totals.expense;

  return (
    <div className="min-h-screen font-sans text-white pb-12 selection:bg-pink-500/30">
      <div className="vibrant-bg"></div>
      {/* Header */}
      <nav className="bg-white/5 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3 group cursor-default">
            <div className="bg-gradient-to-tr from-pink-500 to-violet-600 p-2.5 rounded-2xl shadow-xl shadow-pink-500/20 group-hover:scale-110 transition-transform duration-300">
              <FaWallet className="text-white" size={20} />
            </div>
            <h1 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-violet-400 to-cyan-400 tracking-tight">
              FinTrack
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-sm font-semibold text-white/60 bg-white/5 px-4 py-1.5 rounded-full border border-white/10">
              {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </div>
            <button 
              onClick={logout}
              className="p-2 text-slate-400 hover:text-red-500 transition-colors"
              title="Logout"
            >
              <FaSignOutAlt size={20} />
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          <div className="glass-card p-8 group hover:-translate-y-1 transition-all duration-300 cursor-default">
            <div className="flex items-center space-x-5">
              <div className="bg-pink-500/10 p-4 rounded-2xl text-pink-400 group-hover:bg-pink-500 group-hover:text-white transition-colors duration-300">
                <FaWallet size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Total Balance</p>
                <h2 className={`text-3xl font-black transition-colors ${balance >= 0 ? 'text-white' : 'text-rose-400'}`}>
                  ₹{balance.toLocaleString()}
                </h2>
              </div>
            </div>
          </div>
          
          <div className="glass-card p-8 group hover:-translate-y-1 transition-all duration-300 cursor-default">
            <div className="flex items-center space-x-5">
              <div className="bg-emerald-500/10 p-4 rounded-2xl text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
                <FaArrowUp size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Total Income</p>
                <h2 className="text-3xl font-black text-emerald-400">
                  +₹{totals.income.toLocaleString()}
                </h2>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 group hover:-translate-y-1 transition-all duration-300 cursor-default">
            <div className="flex items-center space-x-5">
              <div className="bg-rose-500/10 p-4 rounded-2xl text-rose-400 group-hover:bg-rose-500 group-hover:text-white transition-colors duration-300">
                <FaArrowDown size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Total Expense</p>
                <h2 className="text-3xl font-black text-rose-400">
                  -₹{totals.expense.toLocaleString()}
                </h2>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="mb-12">
          <Chart transactions={transactions} />
        </div>

        {/* Action Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <Form onTransactionAdded={fetchTransactions} />
          </div>
          <div className="lg:col-span-8 h-[700px]">
            <TransactionList transactions={transactions} onTransactionDeleted={fetchTransactions} />
          </div>
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
