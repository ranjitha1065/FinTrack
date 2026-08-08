import React from 'react';
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis
} from 'recharts';

const Chart = ({ transactions }) => {
  const totals = transactions.reduce((acc, current) => {
    if (current.type === 'income') acc.income += current.amount;
    else acc.expense += current.amount;
    return acc;
  }, { income: 0, expense: 0 });

  const pieData = [
    { name: 'Income', value: totals.income },
    { name: 'Expense', value: totals.expense }
  ];

  const COLORS = ['#10B981', '#EF4444'];

  const categoryMap = transactions.reduce((acc, t) => {
    if (t.type === 'expense') {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
    }
    return acc;
  }, {});

  const barData = Object.keys(categoryMap).map(key => ({
    name: key,
    value: categoryMap[key]
  })).sort((a, b) => b.value - a.value).slice(0, 5);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full text-white">
      <div className="glass-card p-8 h-[400px] border border-white/10 shadow-2xl">
        <h3 className="text-sm font-black mb-8 text-white/40 uppercase tracking-widest flex items-center">
          <span className="w-1 h-4 bg-emerald-500 rounded-full mr-3"></span>
          Revenue vs Expenses
        </h3>
        <ResponsiveContainer width="100%" height="80%">
          <PieChart>
            <Pie
              data={pieData}
              innerRadius={80}
              outerRadius={110}
              paddingAngle={10}
              dataKey="value"
              stroke="none"
              animationBegin={0}
              animationDuration={1500}
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} cornerRadius={8} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                borderRadius: '24px', 
                border: 'none', 
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
                padding: '16px 24px',
                fontWeight: '800'
              }} 
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="glass-card p-8 h-[400px] border border-white/10 shadow-2xl">
        <h3 className="text-sm font-black mb-8 text-white/40 uppercase tracking-widest flex items-center">
          <span className="w-1 h-4 bg-pink-500 rounded-full mr-3"></span>
          Top Categories
        </h3>
        <ResponsiveContainer width="100%" height="80%">
          <BarChart data={barData}>
            <XAxis 
              dataKey="name" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false} 
              tick={{ fill: '#94a3b8', fontWeight: 700 }}
              dy={10}
            />
            <Tooltip 
              cursor={{ fill: 'rgba(99, 102, 241, 0.05)', radius: 16 }}
              contentStyle={{ 
                borderRadius: '24px', 
                border: 'none', 
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
                padding: '16px 24px',
                fontWeight: '800'
              }}
            />
            <Bar 
              dataKey="value" 
              fill="url(#barGradient)" 
              radius={[12, 12, 12, 12]} 
              barSize={40}
              animationDuration={1500}
            >
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Chart;
