'use client'; // <--- TAMBAHKAN BARIS INI
import React, { useState } from 'react';

// --- Konfigurasi Warna dan Konstanta ---
// Konstanta Warna Utama (digunakan di Tailwind)
const PRIMARY_COLOR_HEX = '#d95319'; // Oranye Khas
const PRIMARY_COLOR_TAILWIND = 'text-[#d95319]';
const BG_PRIMARY_COLOR_TAILWIND = 'bg-[#d95319]';
const HOVER_TEXT_COLOR = 'hover:text-white';
const FONT_FAMILY = "font-['Inter']";

// Data untuk Tautan Navigasi
const navItems = [
  { name: 'Home', link: '/' },
  { name: 'Berita', link: '/berita' },
  { name: 'Profil', link: '/profil' },
];

// --- Definisi Tipe Data untuk Destinasi Unggulan ---
interface Destination {
  name: string;
  description: string;
  image: string;
  link: string;
}

// --- Data Dummy Destinasi Unggulan ---
const featuredDestinations: Destination[] = [
  {
    name: "Kawah Bromo",
    description: "Pendakian singkat menuju kawah aktif yang menawan, dikelilingi lautan pasir yang luas dan mistis.",
    image: "https://placehold.co/600x400/34495e/ffffff?text=Kawah+Bromo",
    link: "/destinasi/kawah-bromo",
  },
  {
    name: "Penanjakan 1 (Sunrise)",
    description: "Titik terbaik untuk menyaksikan matahari terbit yang legendaris dengan latar Gunung Bromo dan Semeru.",
    image: "https://placehold.co/600x400/e67e22/ffffff?text=Penanjakan+Sunrise",
    link: "/destinasi/penanjakan",
  },
  {
    name: "Bukit Teletubbies",
    description: "Hamparan padang savana hijau yang indah, sering disebut bukit 'Teletubbies' karena bentuknya yang landai.",
    image: "https://placehold.co/600x400/2ecc71/ffffff?text=Bukit+Savana",
    link: "/destinasi/savana",
  },
];

// --- Komponen Utama Aplikasi ---
const App = () => {
  // State untuk mengontrol status menu mobile
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Pastikan useState terimpor di atas

  // Komponen Header/Navbar (didefinisikan di dalam App untuk akses state)
  const Header = () => {
    return (
      <header className="bg-gray-900 shadow-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo/Nama Situs */}
            <div className="flex-shrink-0">
              <a href="/" className="text-2xl font-extrabold text-white tracking-wider rounded-lg p-1 transition duration-150 hover:bg-gray-800">
                Wisata <span className={PRIMARY_COLOR_TAILWIND}>Alam</span>
              </a>
            </div>

            {/* Tautan Desktop */}
            <nav className="hidden md:block">
              <div className="ml-10 flex items-center space-x-6">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.link}
                    className={`text-gray-300 ${HOVER_TEXT_COLOR} px-3 py-2 rounded-md text-sm font-medium transition duration-150`}
                  >
                    {item.name}
                  </a>
                ))}
                <a
                  href="/destinasi"
                  className={`ml-4 px-4 py-2 rounded-full text-sm font-bold text-white ${BG_PRIMARY_COLOR_TAILWIND} shadow-lg transition duration-300 hover:opacity-80`}
                >
                  Jelajahi
                </a>
              </div>
            </nav>

            {/* Tombol Mobile Menu */}
            <div className="flex md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                type="button"
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white transition duration-150"
                aria-controls="mobile-menu"
                aria-expanded={isMenuOpen}
              >
                <span className="sr-only">Buka menu utama</span>
                {/* Icon Hamburger atau Close (Menggunakan inline SVG) */}
                
                {!isMenuOpen ? (
                  // Hamburger Icon
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 block">
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                  </svg>
                ) : (
                  // Close Icon
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 block">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Content */}
        <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden`} id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-800">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.link}
                className={`text-gray-300 ${HOVER_TEXT_COLOR} block px-3 py-2 rounded-md text-base font-medium transition duration-150 hover:bg-gray-700`}
                onClick={() => setIsMenuOpen(false)} // Tutup menu setelah diklik
              >
                {item.name}
              </a>
            ))}
            <a
              href="/destinasi"
              className={`block px-3 py-2 text-base font-bold rounded-full text-white ${BG_PRIMARY_COLOR_TAILWIND} mt-2 text-center transition duration-300 hover:opacity-80 shadow-md`}
              onClick={() => setIsMenuOpen(false)}
            >
              Mulai Petualangan Anda
            </a>
          </div>
        </div>
      </header>
    );
  };
  
  return (
    <div className={`min-h-screen flex flex-col bg-gray-50 ${FONT_FAMILY}`}>
      
      {/* 1. Header Component */}
      <Header />
      
      <main className="flex-grow">
        
        {/* -------------------- Hero Section: Sambutan Utama -------------------- */}
        <div className="relative h-[65vh] md:h-[85vh] flex items-center justify-center text-center overflow-hidden">
          {/* Latar Belakang Placeholder */}
          <img 
            src="https://placehold.co/1920x1080/1c2833/ffffff?text=Gunung+Bromo+Tengger+Semeru" 
            alt="Latar belakang Gunung Bromo" 
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          />
          {/* Overlay untuk keterbacaan teks */}
          <div className="absolute inset-0 bg-gray-900 opacity-50"></div>
          
          <div className="relative z-10 p-4 max-w-5xl">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold leading-tight mb-4 text-white drop-shadow-2xl">
              Jelajahi Keajaiban Alam <span className={PRIMARY_COLOR_TAILWIND}>Indonesia</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-10 drop-shadow-md font-medium">
              Selamat datang di gerbang informasi terpadu kawasan Bromo, Tengger, dan Semeru.
            </p>
            <a
              href="/destinasi"
              className={`inline-block px-10 py-4 font-extrabold text-lg rounded-full shadow-2xl transition duration-300 transform hover:scale-[1.03] ${BG_PRIMARY_COLOR_TAILWIND} text-white ring-4 ring-white/50`}
            >
              Mulai Petualangan Anda
            </a>
          </div>
        </div>

        {/* -------------------- Destinasi Unggulan (Highlights) -------------------- */}
        <section className="container mx-auto px-6 py-16 md:py-24">
          <h2 className={`text-4xl font-bold text-center mb-4 text-gray-900`}>
            Destinasi <span className={PRIMARY_COLOR_TAILWIND}>Pilihan</span>
          </h2>
          <p className={`text-xl text-center mb-16 text-gray-600 font-light`}>
            Spot wajib kunjung di kawasan konservasi.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {featuredDestinations.map((dest, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-100 transition duration-300 hover:shadow-2xl hover:border-[#d95319] transform hover:-translate-y-1"
              >
                <img 
                  src={dest.image} 
                  alt={dest.name} 
                  className="w-full h-56 object-cover"
                  // Penanganan error gambar sudah diperbaiki di langkah sebelumnya
                  onError={(e) => { 
                    (e.target as HTMLImageElement).onerror = null; 
                    (e.target as HTMLImageElement).src = "https://placehold.co/600x400/AAAAAA/333333?text=Foto+Tidak+Tersedia"; 
                  }}
                />
                <div className="p-6 md:p-8">
                  <h3 className="text-2xl font-bold mb-3 text-gray-900">{dest.name}</h3>
                  <p className="text-gray-600 mb-6 line-clamp-3">{dest.description}</p>
                  <a 
                    href={dest.link} 
                    className={`inline-flex items-center font-bold ${PRIMARY_COLOR_TAILWIND} hover:underline transition duration-150`}
                  >
                    Lihat Detail 
                    <svg xmlns="http://www.w3.org/2000/svg" className="ml-2 h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* -------------------- CTA Cepat (Menghubungkan ke Berita & Profil) -------------------- */}
        <section className={`py-16 px-4 ${BG_PRIMARY_COLOR_TAILWIND} bg-opacity-95`}>
          <div className="container mx-auto text-center text-white">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">Informasi Penting dan Komitmen Kami</h2>
            <p className="text-lg mb-10 opacity-90 font-light max-w-3xl mx-auto">
              Dapatkan update terkini tentang konservasi, aturan kunjungan, dan pelajari lebih lanjut tentang visi kami dalam menjaga keindahan alam ini.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <a 
                href="/berita" 
                className="px-8 py-3 bg-white text-gray-900 font-bold rounded-full shadow-xl transition duration-300 hover:bg-gray-100 transform hover:scale-105"
              >
                Cek Berita Terbaru
              </a>
              <a 
                href="/profil" 
                className="px-8 py-3 border-2 border-white text-white font-bold rounded-full transition duration-300 hover:bg-white hover:text-[#d95319] transform hover:scale-105"
              >
                Pelajari Visi Kami
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* -------------------- Footer Sederhana -------------------- */}
      <footer className="bg-gray-900 py-8 text-center text-gray-400 text-sm">
        <div className="container mx-auto px-4">
          <p className="text-base font-semibold text-white mb-2">Wisata Alam</p>
          <p>&copy; {new Date().getFullYear()} Wisata Alam Indonesia. Hak Cipta Dilindungi.</p>
          <p className="mt-1 text-xs opacity-70">Konservasi Bromo-Tengger-Semeru untuk Generasi Mendatang.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;