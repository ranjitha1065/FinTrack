import React, { useState } from 'react';
import axios from 'axios';

const Form = ({ onTransactionAdded }) => {
  const [formData, setFormData] = useState({
    amount: '',
    category: '',
    type: 'expense',
    date: new Date().toISOString().split('T')[0],
    description: ''
  });

  const categories = [
    'Food', 'Rent', 'Transport', 'Shopping', 'Entertainment', 'Health', 'Salary', 'Investment', 'Other'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/add', formData);
      setFormData({
        amount: '',
        category: '',
        type: 'expense',
        date: new Date().toISOString().split('T')[0],
        description: ''
      });
      onTransactionAdded();
    } catch (error) {
      console.error('Error adding transaction:', error);
    }
  };

  return (
    <div className="glass-card p-8 border border-white/10 shadow-2xl">
      <h2 className="text-xl font-black mb-6 text-white tracking-tight flex items-center">
        <span className="w-1.5 h-6 bg-pink-500 rounded-full mr-3"></span>
        Add Transaction
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] ml-1">Type</label>
            <div className="relative">
              <select
                className="w-full p-3.5 rounded-2xl border border-white/10 bg-white/5 focus:ring-4 focus:ring-pink-500/10 focus:border-pink-500 outline-none transition-all text-sm font-semibold appearance-none cursor-pointer text-white"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="19 9l-7 7-7-7" /></svg>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-1">Amount</label>
            <div className="relative group">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold group-focus-within:text-indigo-600 transition-colors">₹</span>
              <input
                type="number"
                required
                placeholder="0.00"
                className="w-full p-3.5 pl-8 rounded-2xl border border-slate-200 bg-slate-50/50 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-sm font-bold placeholder:text-slate-300"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-1">Category</label>
          <div className="relative">
            <select
              required
              className="w-full p-3.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-sm font-semibold appearance-none cursor-pointer"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="19 9l-7 7-7-7" /></svg>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-1">Date</label>
          <input
            type="date"
            required
            className="w-full p-3.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-sm font-semibold text-slate-600"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-1">Note</label>
          <textarea
            className="w-full p-4 rounded-2xl border border-slate-200 bg-slate-50/50 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-sm font-medium resize-none placeholder:text-slate-300"
            placeholder="What was this for?"
            rows="3"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-pink-500 to-violet-600 text-white font-bold py-4 rounded-2xl hover:shadow-xl hover:shadow-pink-500/30 active:scale-[0.98] transition-all transform duration-200 tracking-tight"
        >
          Save Transaction
        </button>
      </form>
    </div>
  );
};

export default Form;
