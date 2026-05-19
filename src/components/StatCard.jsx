import React from 'react';

export default function StatCard({ title, value, icon, change, isPositive }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-400 uppercase">{title}</p>
        <p className="text-2xl font-bold mt-2 text-gray-800">{value}</p>
        <span className={`text-xs font-semibold inline-block mt-2 px-2 py-0.5 rounded ${
          isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
        }`}>
          {isPositive ? '↑' : '↓'} {change} bulan ini
        </span>
      </div>
      <div className="text-3xl p-3 bg-gray-50 rounded-lg">{icon}</div>
    </div>
  );
}