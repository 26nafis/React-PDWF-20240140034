import React, { useState, useRef } from 'react';
import Sidebar from './components/Sidebar';
import StatCard from './components/StatCard';

export default function App() {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const fileInputRef = useRef(null);

  // ----------------------------------------------------
  // DATA MANAGEMENT (10 FITUR INTEGRATED)
  // ----------------------------------------------------
  
  // 1 & 2. State Data Produk Elektronik Utama (Mendukung Unggah Gambar & Objek Lengkap)
  const [products, setProducts] = useState([
    { id: 1, name: 'MacBook Pro M3', category: 'Laptop', price: 'Rp 24.999.000', stock: 12, brand: 'Apple', desc: 'Laptop professional kelas berat chip M3.', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=300&q=80', emoji: '💻' },
    { id: 2, name: 'iPhone 15 Pro', category: 'Smartphone', price: 'Rp 18.499.000', stock: 0, brand: 'Apple', desc: 'Titanium design dengan sistem kamera pro.', image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=300&q=80', emoji: '📱' },
    { id: 3, name: 'Smart TV OLED 55"', category: 'TV', price: 'Rp 12.500.000', stock: 8, brand: 'LG', desc: '4K Ultra HD dengan AI Processor.', image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=300&q=80', emoji: '📺' },
    { id: 4, name: 'Kulkas 2 Pintu Inverter', category: 'Peralatan Rumah Tangga', price: 'Rp 4.800.000', stock: 2, brand: 'Polytron', desc: 'Hemat energi hemat listrik kapasitas besar.', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=300&q=80', emoji: '🧊' },
    { id: 5, name: 'Headset WH-1000XM5', category: 'Aksesoris', price: 'Rp 4.299.000', stock: 25, brand: 'Sony', desc: 'Wireless industry-leading noise canceling.', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=300&q=80', emoji: '🎧' },
  ]);

  // 4. Data Transaksi / Pesanan Pelanggan
  const [transactions, setTransactions] = useState([
    { id: 'TRX-901', customer: 'Nafis Hendrawan', product: 'MacBook Pro M3', total: 'Rp 24.999.000', status: 'Menunggu pembayaran', date: '2026-05-19' },
    { id: 'TRX-882', customer: 'Siti Rahma', product: 'Headset WH-1000XM5', total: 'Rp 4.299.000', status: 'Diproses', date: '2026-05-18' },
    { id: 'TRX-754', customer: 'Budi Santoso', product: 'Kulkas 2 Pintu', total: 'Rp 4.800.000', status: 'Selesai', date: '2026-05-15' },
  ]);

  // 5. Data Pelanggan (Customer)
  const [customers, setCustomers] = useState([
    { id: 'CUST-01', name: 'Nafis Hendrawan', email: 'nafis@email.com', phone: '08123456789', address: 'Yogyakarta', history: '2 Transaksi' },
    { id: 'CUST-02', name: 'Siti Rahma', email: 'siti@email.com', phone: '08776543210', address: 'Bandung', history: '1 Transaksi' },
    { id: 'CUST-03', name: 'Budi Santoso', email: 'budi@email.com', phone: '08991122334', address: 'Surabaya', history: '5 Transaksi' },
  ]);

  // 8. Data Manajemen Akun Admin Toko
  const [admins, setAdmins] = useState([
    { id: 'ADM-01', name: 'Pratama Agung', email: 'agung@techmart.com', role: 'Super Admin' },
    { id: 'ADM-02', name: 'Doni Setiawan', email: 'doni@techmart.com', role: 'Admin Gudang' },
    { id: 'ADM-03', name: 'Siska Amelia', email: 'siska@techmart.com', role: 'Admin Kasir' },
  ]);

  // 9. Informasi Dasar Konfigurasi Pengaturan Toko
  const [shopSettings, setShopSettings] = useState({
    name: 'TechMart Indonesia',
    logo: '⚡',
    address: 'Jl. Teknik Informatika No. 45, Kampus Terpadu UMY',
    payment: 'Bank Transfer (BCA, Mandiri), E-Wallet (Dana, GoPay)',
    shipping: 'Rp 15.000 flat rate wilayah kota',
    contact: 'support@techmart.co.id | +62 21-555-1234'
  });

  // 10. Notifikasi Log Realtime
  const [notifications, setNotifications] = useState([
    { id: 1, text: '📦 Pesanan baru #TRX-901 masuk (MacBook Pro M3)' },
    { id: 2, text: '⚠️ Stok Kulkas 2 Pintu Inverter sisa 2 unit!' },
    { id: 3, text: '💰 Pembayaran #TRX-882 berhasil dikonfirmasi' },
    { id: 4, text: '✨ Produk baru ditambahkan ke katalog' }
  ]);

  // State Kontrol Aplikasi
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form State Gabungan
  const [productForm, setProductForm] = useState({
    name: '', category: 'Laptop', price: '', stock: '', brand: '', desc: '', image: null, emoji: '📦'
  });

  // ----------------------------------------------------
  // HANDLER FUNCTIONS & LOGIC
  // ----------------------------------------------------

  const triggerSystemNotif = (text) => {
    setNotifications([{ id: Date.now(), text }, ...notifications]);
  };

  // Handler Konversi Gambar ke Base64 (Sesuai Kode Asli)
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProductForm({ ...productForm, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  // Handler Import Excel CSV (Sesuai Kode Asli)
  const handleExcelImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target.result;
      const lines = text.split('\n');
      const importedProducts = [];

      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        const columns = line.split(/[,;]/);
        if (columns.length >= 4) {
          const name = columns[0].replace(/['"]+/g, '');
          const category = columns[1].replace(/['"]+/g, '');
          const priceRaw = columns[2].replace(/['"]+/g, '');
          const stockRaw = columns[3].replace(/['"]+/g, '');

          const stock = parseInt(stockRaw) || 0;
          let price = priceRaw;
          if (!price.startsWith('Rp')) {
            price = 'Rp ' + Number(price).toLocaleString('id-ID');
          }

          importedProducts.push({
            id: Date.now() + i,
            name,
            category,
            price,
            stock,
            brand: 'Imported',
            desc: 'Barang hasil sinkronisasi database eksternal.',
            status: stock > 0 ? 'Tersedia' : 'Habis',
            image: null,
            emoji: '📊'
          });
        }
      }

      if (importedProducts.length > 0) {
        setProducts([...products, ...importedProducts]);
        triggerSystemNotif(`Excel/CSV: Berhasil mengimpor ${importedProducts.length} produk.`);
        alert(`Berhasil mengimport ${importedProducts.length} produk dari file Excel/CSV!`);
      } else {
        alert('Gagal membaca file. Pastikan format kolom sesuai.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // Form Submit (Dukungan Create Baru & Update Data Sekaligus)
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!productForm.name || !productForm.price || !productForm.stock) {
      alert('Mohon isi semua data esensial!');
      return;
    }

    let formattedPrice = productForm.price;
    if (typeof formattedPrice === 'number' || !formattedPrice.startsWith('Rp')) {
      formattedPrice = 'Rp ' + Number(formattedPrice).toLocaleString('id-ID');
    }

    const parseStock = Number(productForm.stock);

    if (isEditMode) {
      setProducts(products.map(p => p.id === editingId ? {
        ...p,
        name: productForm.name,
        category: productForm.category,
        price: formattedPrice,
        stock: parseStock,
        brand: productForm.brand || 'Umum',
        desc: productForm.desc || 'Tidak ada deskripsi.',
        image: productForm.image,
        status: parseStock > 0 ? 'Tersedia' : 'Habis'
      } : p));
      triggerSystemNotif(`📝 Produk "${productForm.name}" berhasil diperbarui.`);
    } else {
      const dataBaru = {
        id: Date.now(),
        name: productForm.name,
        category: productForm.category,
        price: formattedPrice,
        stock: parseStock,
        brand: productForm.brand || 'Umum',
        desc: productForm.desc || 'Tidak ada deskripsi.',
        status: parseStock > 0 ? 'Tersedia' : 'Habis',
        image: productForm.image,
        emoji: productForm.image ? null : '📦'
      };
      setProducts([...products, dataBaru]);
      triggerSystemNotif(`✨ Produk baru ditambahkan: ${productForm.name}`);
    }

    setProductForm({ name: '', category: 'Laptop', price: '', stock: '', brand: '', desc: '', image: null, emoji: '📦' });
    setIsModalOpen(false);
    setIsEditMode(false);
  };

  const handleEditInit = (product) => {
    const cleanPrice = product.price.replace(/[^\d]/g, '');
    setProductForm({
      name: product.name,
      category: product.category,
      price: cleanPrice,
      stock: product.stock,
      brand: product.brand || '',
      desc: product.desc || '',
      image: product.image,
      emoji: product.emoji
    });
    setEditingId(product.id);
    setIsEditMode(true);
    setIsModalOpen(true);
  };

  const handleDelete = (id, name) => {
    if (confirm(`Apakah Anda yakin ingin menghapus produk "${name}"?`)) {
      setProducts(products.filter(p => p.id !== id));
      triggerSystemNotif(`❌ Produk "${name}" dikeluarkan dari katalog.`);
    }
  };

  const handleStatusChange = (id, newStatus) => {
    setTransactions(transactions.map(t => t.id === id ? { ...t, status: newStatus } : t));
    triggerSystemNotif(`💼 Status pesanan ${id} diperbarui ke: ${newStatus}`);
  };

  const executeExport = (tipeDoc) => {
    alert(`🖨️ Membuka Jendela Cetak Sistem / Dokumen Ekspor: ${tipeDoc}`);
    window.print();
  };

  const filteredProducts = products.filter(product => {
    return product.name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* SIDEBAR NAVIGATION */}
      <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />

      {/* BLOCK UTAMA */}
      <div className="flex-1 md:ml-64 p-6 lg:p-10 transition-all duration-300">
        
        {/* TOP HEADER */}
        <header className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 mb-8 border-b border-slate-200 pb-5">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight capitalize">Panel {activeMenu.replace('-', ' ')}</h1>
            <p className="text-slate-500 text-sm mt-1">Sistem Pusat Kendali Operasional Usaha Elektronik.</p>
          </div>
          {/* FITUR 10: NOTIFIKASI MINI LOG */}
          <div className="w-full xl:w-80 bg-blue-50/80 border border-blue-100 rounded-xl p-3 max-h-24 overflow-y-auto text-xs shadow-sm">
            <p className="font-bold text-blue-900 mb-1 flex items-center gap-1"><span>🔔</span> Pemberitahuan Sistem:</p>
            {notifications.map(n => <p key={n.id} className="text-slate-600 py-0.5 border-b border-blue-50 last:border-0 truncate">{n.text}</p>)}
          </div>
        </header>

        {/* ----------------------------------------------------
            1. MENU: DASHBOARD UTAMA
        ---------------------------------------------------- */}
        {activeMenu === 'dashboard' && (
          <div className="space-y-8">
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard title="Pendapatan Bulan Ini" value="Rp 12.000.000" icon="💰" change="Target Tercapai" isPositive={true} />
              <StatCard title="Total Produk Elektronik" value={`${products.length} Items`} icon="📦" change="Aktif" isPositive={true} />
              <StatCard title="Jumlah Pelanggan" value={`${customers.length} Akun`} icon="👥" change="Terverifikasi" isPositive={true} />
              <StatCard title="Pesanan Hari Ini" value="23 Transaksi" icon="⚡" change="+12.3%" isPositive={true} />
            </section>

            {/* GRAFIK PENJUALAN PROFESIONAL (NATIVE SVG) */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Kurva Analisis Tren Penjualan Harian</h3>
                  <p className="text-xs text-slate-400">Visualisasi realtime pergerakan omset toko</p>
                </div>
                <span className="text-[11px] bg-emerald-50 text-emerald-700 font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">Live Monitor</span>
              </div>
              
              <div className="relative w-full h-64 bg-slate-50/50 rounded-xl p-4 border border-slate-100 flex items-end">
                <div className="absolute inset-x-0 top-0 h-full flex flex-col justify-between p-4 pointer-events-none opacity-40">
                  <div className="border-b border-dashed border-slate-200 w-full text-[10px] text-slate-400 text-right">Rp 15.000.000</div>
                  <div className="border-b border-dashed border-slate-200 w-full text-[10px] text-slate-400 text-right">Rp 10.000.000</div>
                  <div className="border-b border-dashed border-slate-200 w-full text-[10px] text-slate-400 text-right">Rp 5.000.000</div>
                </div>

                <svg className="absolute inset-0 w-full h-full p-4" viewBox="0 0 500 200" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="proGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3"/>
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0"/>
                    </linearGradient>
                  </defs>
                  <path d="M 0 160 Q 100 120 200 60 T 400 90 T 500 40 L 500 200 L 0 200 Z" fill="url(#proGradient)" />
                  <path d="M 0 160 Q 100 120 200 60 T 400 90 T 500 40" fill="none" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
                </svg>

                <div className="w-full flex justify-between text-xs font-bold text-slate-400 px-2 z-10">
                  <span>Minggu 1</span>
                  <span>Minggu 2</span>
                  <span>Minggu 3</span>
                  <span>Minggu 4 (Berjalan)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------
            2. MENU: MANAJEMEN PRODUK (CRUD & UPLOAD & EXCEL)
        ---------------------------------------------------- */}
        {activeMenu === 'produk' && (
          <section className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex flex-col xl:flex-row xl:items-center justify-between gap-4 bg-slate-50/50">
              <input
                type="text" placeholder="Cari nama barang elektronik..."
                className="px-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white w-full xl:w-72"
                value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              />
              
              <div className="flex flex-wrap gap-2 w-full xl:w-auto">
                <input type="file" accept=".csv" ref={fileInputRef} onChange={handleExcelImport} className="hidden" />
                <button onClick={() => fileInputRef.current.click()} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shadow-sm">
                  <span>📥</span> Import CSV (.excel)
                </button>
                <button onClick={() => { setIsEditMode(false); setProductForm({ name: '', category: 'Laptop', price: '', stock: '', brand: '', desc: '', image: null, emoji: '📦' }); setIsModalOpen(true); }} className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shadow-sm">
                  <span>➕</span> Tambah Produk Manual
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-xs uppercase font-extrabold tracking-wider border-b border-slate-100">
                    <th className="px-6 py-4">Foto / Spesifikasi</th>
                    <th className="px-6 py-4">Merk & Kategori</th>
                    <th className="px-6 py-4">Harga Jual</th>
                    <th className="px-6 py-4">Stok Gudang</th>
                    <th className="px-6 py-4 text-center">Aksi Operasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/40 transition-colors">
                      <td className="px-6 py-4 flex items-center gap-4 font-bold text-slate-900">
                        {p.image ? (
                          <img src={p.image} alt={p.name} className="w-14 h-14 object-cover rounded-xl border border-slate-200 bg-white" />
                        ) : (
                          <span className="text-2xl p-1 bg-slate-100 rounded-xl w-14 h-14 flex items-center justify-center">{p.emoji || '📦'}</span>
                        )}
                        <div>
                          <p className="text-base text-slate-800">{p.name}</p>
                          <p className="text-xs text-slate-400 font-normal line-clamp-1 max-w-xs">{p.desc || 'Belum ada deskripsi spesifikasi.'}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="block text-slate-800 font-bold">{p.brand || 'Umum'}</span>
                        <span className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-500 font-bold rounded-md uppercase inline-block mt-1">{p.category}</span>
                      </td>
                      <td className="px-6 py-4 font-black text-slate-900 text-base">{p.price}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${p.stock > 0 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                          {p.stock} Unit ({p.stock > 0 ? 'Tersedia' : 'Habis'})
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center space-x-1 whitespace-nowrap">
                        <button onClick={() => handleEditInit(p)} className="text-amber-600 hover:bg-amber-50 font-bold text-xs px-3 py-1.5 rounded-lg transition-all">Edit</button>
                        <button onClick={() => handleDelete(p.id, p.name)} className="text-red-500 hover:bg-red-50 font-bold text-xs px-3 py-1.5 rounded-lg transition-all">Hapus</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ----------------------------------------------------
            3. MENU: KATEGORI PRODUK
        ---------------------------------------------------- */}
        {activeMenu === 'kategori' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {['Laptop', 'Komputer', 'Smartphone', 'Gaming', 'Aksesoris', 'Peralatan Rumah Tangga', 'TV'].map((kat, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
                <div>
                  <h3 className="font-extrabold text-slate-800 text-lg">{kat}</h3>
                  <p className="text-xs text-slate-400 mt-1">{products.filter(p => p.category === kat).length} Komoditas Terdaftar</p>
                </div>
                <span className="text-xl bg-blue-50 p-3 rounded-xl text-blue-600 font-mono">🏷️</span>
              </div>
            ))}
          </div>
        )}

        {/* ----------------------------------------------------
            4. MENU: MANAJEMEN TRANSAKSI
        ---------------------------------------------------- */}
        {activeMenu === 'transaksi' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-xs uppercase font-extrabold border-b border-slate-100">
                    <th className="px-6 py-4">ID Invoice</th>
                    <th className="px-6 py-4">Nama Pelanggan</th>
                    <th className="px-6 py-4">Item Pesanan</th>
                    <th className="px-6 py-4">Total Bayar</th>
                    <th className="px-6 py-4">Ubah Status</th>
                    <th className="px-6 py-4 text-center">Cetak</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {transactions.map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50/50">
                      <td className="px-6 py-4 font-mono font-bold text-blue-600">{t.id}</td>
                      <td className="px-6 py-4 text-slate-900 font-bold">{t.customer}</td>
                      <td className="px-6 py-4 text-slate-600">{t.product}</td>
                      <td className="px-6 py-4 font-extrabold text-slate-900">{t.total}</td>
                      <td className="px-6 py-4">
                        <select 
                          value={t.status} 
                          onChange={(e) => handleStatusChange(t.id, e.target.value)}
                          className="px-2 py-1.5 border border-slate-200 rounded-lg text-xs font-bold text-slate-700 bg-white"
                        >
                          <option value="Menunggu pembayaran">Menunggu pembayaran</option>
                          <option value="Diproses">Diproses</option>
                          <option value="Dikirim">Dikirim</option>
                          <option value="Selesai">Selesai</option>
                          <option value="Dibatalkan">Dibatalkan</option>
                        </select>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button onClick={() => executeExport(`Invoice-${t.id}`)} className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-3 py-1.5 rounded-lg transition-all">
                          📄 Invoice
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------
            5. MENU: DATA PELANGGAN
        ---------------------------------------------------- */}
        {activeMenu === 'pelanggan' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {customers.map(c => (
              <div key={c.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-extrabold text-slate-900 text-lg">{c.name}</h3>
                    <span className="text-[10px] bg-blue-100 text-blue-700 font-bold px-2.5 py-0.5 rounded-full uppercase">{c.id}</span>
                  </div>
                  <div className="mt-4 space-y-2 text-xs text-slate-600 font-medium">
                    <p>📧 <span className="text-slate-800">{c.email}</span></p>
                    <p>📞 <span className="text-slate-800">{c.phone}</span></p>
                    <p>📍 <span className="text-slate-800">{c.address}</span></p>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-400 font-medium">Riwayat Pembelian:</span>
                  <span className="text-blue-600 bg-blue-50 px-2 py-1 rounded-lg">{c.history}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ----------------------------------------------------
            6. MENU: MANAJEMEN STOK INVENTARIS
        ---------------------------------------------------- */}
        {activeMenu === 'stok' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
            <div className="bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-xl text-xs font-bold flex items-center gap-2">
              <span>⚠️</span> Sistem Peringatan: Stok barang berlabel "Habis" otomatis terdeteksi merah dalam sistem logistik gudang.
            </div>
            <div className="space-y-3">
              {products.map(p => (
                <div key={p.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 text-sm font-bold text-slate-800 gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{p.emoji || '📦'}</span>
                    <div>
                      <p>{p.name}</p>
                      <p className="text-xs text-slate-400 font-medium">Kategori: {p.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-6">
                    <span className="font-mono text-xs text-slate-500">Jumlah: {p.stock} Unit</span>
                    <div className="space-x-1">
                      <button onClick={() => { p.stock += 5; p.status = 'Tersedia'; setProducts([...products]); triggerSystemNotif(`📥 Stok masuk ${p.name} (+5)`) }} className="bg-emerald-600 text-white text-xs px-2.5 py-1 rounded-lg font-black hover:bg-emerald-700">+</button>
                      <button onClick={() => { if(p.stock > 0){ p.stock -= 1; if(p.stock === 0) p.status='Habis'; setProducts([...products]); triggerSystemNotif(`📤 Stok keluar ${p.name} (-1)`) } }} className="bg-red-600 text-white text-xs px-2.5 py-1 rounded-lg font-black hover:bg-red-700">-</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ----------------------------------------------------
            7. MENU: LAPORAN PENJUALAN (EXPORTABLE)
        ---------------------------------------------------- */}
        {activeMenu === 'laporan' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-100 pb-4 gap-4">
              <div>
                <h3 className="font-extrabold text-lg text-slate-900">Berkas Konsolidasi Laporan Keuangan</h3>
                <p className="text-xs text-slate-400">Pilih berkas format pencetakan yang diinginkan</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button onClick={() => executeExport('Laporan-PDF')} className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-3 py-2 rounded-xl shadow-sm transition-all">Export PDF</button>
                <button onClick={() => executeExport('Laporan-Excel')} className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-2 rounded-xl shadow-sm transition-all">Export Excel</button>
                <button onClick={() => executeExport('Print-Laporan')} className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3 py-2 rounded-xl shadow-sm transition-all">Print Laporan</button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
              <div className="p-4 bg-slate-50 border rounded-xl font-bold"><p className="text-[10px] text-slate-400 uppercase tracking-wider">Larian Harian</p><p className="text-base text-slate-800 mt-1">Rp 1.250.000</p></div>
              <div className="p-4 bg-slate-50 border rounded-xl font-bold"><p className="text-[10px] text-slate-400 uppercase tracking-wider">Laporan Bulanan</p><p className="text-base text-blue-600 mt-1">Rp 12.000.000</p></div>
              <div className="p-4 bg-slate-50 border rounded-xl font-bold"><p className="text-[10px] text-slate-400 uppercase tracking-wider">Laporan Tahunan</p><p className="text-base text-slate-800 mt-1">Rp 144.000.000</p></div>
              <div className="p-4 bg-slate-50 border rounded-xl font-bold"><p className="text-[10px] text-slate-400 uppercase tracking-wider">Produk Terlaris</p><p className="text-sm text-emerald-600 mt-1 truncate">MacBook Pro M3</p></div>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------
            8. MENU: MANAJEMEN ADMIN ROLE
        ---------------------------------------------------- */}
        {activeMenu === 'admin' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-4 bg-slate-50 font-bold text-slate-700 text-sm border-b border-slate-100">Daftar Akun Otoritas Akses Karyawan</div>
            <div className="divide-y divide-slate-100">
              {admins.map(a => (
                <div key={a.id} className="p-4 flex justify-between items-center hover:bg-slate-50/30 text-sm font-bold">
                  <div>
                    <h4 className="text-slate-900 font-extrabold">{a.name}</h4>
                    <p className="text-xs text-slate-400 font-medium">{a.email}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-lg text-xs font-extrabold ${
                    a.role === 'Super Admin' ? 'bg-purple-100 text-purple-700' : a.role === 'Admin Gudang' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'
                  }`}>{a.role}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ----------------------------------------------------
            9. MENU: PENGATURAN INFORMASI TOKO
        ---------------------------------------------------- */}
        {activeMenu === 'pengaturan' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm max-w-xl space-y-4 text-sm font-bold">
            <div>
              <label className="block text-xs font-extrabold text-slate-400 uppercase">Nama Lembaga Toko</label>
              <input type="text" className="w-full mt-1 px-4 py-2 border border-slate-200 rounded-xl bg-slate-50/50" value={shopSettings.name} onChange={(e) => setShopSettings({...shopSettings, name: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-extrabold text-slate-400 uppercase">Alamat Operasional Cabang</label>
              <input type="text" className="w-full mt-1 px-4 py-2 border border-slate-200 rounded-xl bg-slate-50/50" value={shopSettings.address} onChange={(e) => setShopSettings({...shopSettings, address: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-extrabold text-slate-400 uppercase">Kanal Gerbang Pembayaran</label>
              <input type="text" className="w-full mt-1 px-4 py-2 border border-slate-200 rounded-xl bg-slate-50/50" value={shopSettings.payment} onChange={(e) => setShopSettings({...shopSettings, payment: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-extrabold text-slate-400 uppercase">Tarif Ongkos Kirim (Ongkir)</label>
              <input type="text" className="w-full mt-1 px-4 py-2 border border-slate-200 rounded-xl bg-slate-50/50" value={shopSettings.shipping} onChange={(e) => setShopSettings({...shopSettings, shipping: e.target.value})} />
            </div>
            <button onClick={() => alert('⚙️ Pengaturan dasar parameter toko berhasil disimpan.')} className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm transition-all">
              Simpan Konfigurasi Toko
            </button>
          </div>
        )}

      </div>

      {/* ==================== POPUP MODAL FORM GABUNGAN (CREATE & EDIT) ==================== */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-100">
            <div className="p-5 bg-slate-900 text-white flex justify-between items-center">
              <h3 className="font-extrabold">{isEditMode ? '📝 Edit Data Komoditas' : '✨ Daftarkan Produk Elektronik'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white text-lg">✕</button>
            </div>
            
            <form onSubmit={handleFormSubmit} className="p-6 space-y-4 text-sm font-bold text-slate-700">
              <div>
                <label className="block text-xs font-extrabold text-slate-400 uppercase mb-1">Nama Perangkat</label>
                <input type="text" required className="w-full px-4 py-2 border border-slate-200 rounded-xl bg-slate-50/30" value={productForm.name} onChange={(e) => setProductForm({...productForm, name: e.target.value})} />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-400 uppercase mb-1">Foto Unggah Gambar (Lokal File)</label>
                <input type="file" accept="image/*" className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" onChange={handleImageChange} />
                {productForm.image && (
                  <div className="mt-2 flex items-center gap-2 bg-slate-50 p-2 rounded-xl border">
                    <img src={productForm.image} alt="Preview" className="w-14 h-14 object-cover rounded-lg border bg-white" />
                    <span className="text-[11px] text-slate-400 font-medium">Gambar Base64 siap di-commit</span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-extrabold text-slate-400 uppercase mb-1">Kategori</label>
                  <select className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-xs" value={productForm.category} onChange={(e) => setProductForm({...productForm, category: e.target.value})}>
                    <option value="Laptop">Laptop</option>
                    <option value="Smartphone">Smartphone</option>
                    <option value="TV">TV</option>
                    <option value="Peralatan Rumah Tangga">Peralatan Rumah Tangga</option>
                    <option value="Aksesoris">Aksesoris</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-400 uppercase mb-1">Merk / Brand</label>
                  <input type="text" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs" value={productForm.brand} onChange={(e) => setProductForm({...productForm, brand: e.target.value})} placeholder="Contoh: Apple, LG" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-extrabold text-slate-400 uppercase mb-1">Harga (Angka)</label>
                  <input type="number" required className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs" value={productForm.price} onChange={(e) => setProductForm({...productForm, price: e.target.value})} />
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-slate-400 uppercase mb-1">Stok Awal</label>
                  <input type="number" required className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs" value={productForm.stock} onChange={(e) => setProductForm({...productForm, stock: e.target.value})} />
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-400 uppercase mb-1">Deskripsi Produk</label>
                <textarea rows="2" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-normal" value={productForm.desc} onChange={(e) => setProductForm({...productForm, desc: e.target.value})} placeholder="Spesifikasi ringkas..."></textarea>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-xs bg-slate-100 text-slate-700 rounded-xl font-bold">Batal</button>
                <button type="submit" className="px-4 py-2 text-xs bg-blue-600 text-white rounded-xl font-bold shadow-sm hover:bg-blue-700">Simpan Perubahan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}