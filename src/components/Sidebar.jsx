import React from 'react';

export default function Sidebar({ activeMenu, setActiveMenu }) {
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard Utama', icon: '📊' },
    { id: 'produk', name: 'Manajemen Produk', icon: '📦' },
    { id: 'kategori', name: 'Kategori Barang', icon: '🏷️' },
    { id: 'transaksi', name: 'Manajemen Transaksi', icon: '🛒' },
    { id: 'pelanggan', name: 'Data Pelanggan', icon: '👥' },
    { id: 'stok', name: 'Manajemen Stok', icon: '🔄' },
    { id: 'laporan', name: 'Laporan Penjualan', icon: '📈' },
    { id: 'admin', name: 'Manajemen Admin', icon: '🔐' },
    { id: 'pengaturan', name: 'Pengaturan Toko', icon: '⚙️' }
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen hidden lg:flex flex-col fixed left-0 top-0 z-20">
      <div className="p-6 font-extrabold text-xl border-b border-slate-800 flex items-center gap-2 tracking-wide text-blue-400">
        <span>⚡</span> TECHMART ERP
      </div>
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveMenu(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
              activeMenu === item.id ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <span>{item.icon}</span> {item.name}
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-800 text-xs text-slate-500 text-center">
        &copy; 2026 TechMart ERP
      </div>
    </aside>
  );
}