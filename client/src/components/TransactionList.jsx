import React from 'react';
import axios from 'axios';
import { FaTrash, FaArrowUp, FaArrowDown, FaWallet } from 'react-icons/fa';

const TransactionList = ({ transactions, onTransactionDeleted }) => {
  const handleDelete = async (id) => {
    try {
      await axios.delete(`/delete/${id}`);
      onTransactionDeleted();
    } catch (error) {
      console.error('Error deleting transaction:', error);
    }
  };

  if (transactions.length === 0) {
    return (
      <div className="glass-card p-20 text-center flex flex-col items-center justify-center border-dashed border-white/10">
        <div className="bg-white/5 p-6 rounded-3xl mb-6 group-hover:scale-110 transition-transform duration-500">
          <FaWallet className="text-white/20" size={48} />
        </div>
        <h3 className="text-xl font-black text-white tracking-tight">Financial Blank Slate</h3>
        <p className="text-white/40 font-medium mt-2 max-w-[240px] mx-auto leading-relaxed">
          Your financial history is waiting for its first entry. Add an income or expense to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="glass-card p-8 h-full flex flex-col border border-white/10 shadow-2xl">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-black text-yellow tracking-tight flex items-center">
          <span className="w-1.5 h-6 bg-pink-500 rounded-full mr-3"></span>
          Recent History
        </h2>
        <span className="text-[10px] font-bold text-pink-400 bg-pink-500/10 px-3 py-1.5 rounded-full uppercase tracking-widest border border-pink-500/10">
          {transactions.length} Total
        </span>
      </div>
      <div className="flex-grow overflow-y-auto pr-4 custom-scrollbar space-y-4">
        {transactions.map((t) => (
          <div
            key={t._id}
            className="flex items-center justify-between p-5 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/10 hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
          >
            <div className={`absolute left-0 top-0 bottom-0 w-1 ${t.type === 'income' ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
            <div className="flex items-center space-x-5">
              <div className={`p-3.5 rounded-xl shadow-sm ${t.type === 'income' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                {t.type === 'income' ? <FaArrowUp size={14} /> : <FaArrowDown size={14} />}
              </div>
              <div>
                <h3 className="font-black text-white text-sm leading-tight mb-1">{t.category}</h3>
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider">{t.date}</span>
                  {t.description && (
                    <>
                      <span className="text-slate-200 text-[10px]">•</span>
                      <p className="text-[10px] font-medium text-slate-400 line-clamp-1 italic">{t.description}</p>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-5">
              <span className={`font-black text-base tabular-nums ${t.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}`}>
                {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString()}
              </span>
              <button
                onClick={() => handleDelete(t._id)}
                className="p-2.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100 active:scale-90"
                title="Delete Transaction"
              >
                <FaTrash size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Add this to help with the "No Transactions" view

export default TransactionList;
