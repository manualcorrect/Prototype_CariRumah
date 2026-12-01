'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wrench, 
  ShieldCheck, 
  MessageCircle, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight,
  ChevronRight,
  Calendar,
  Layers,
  Box,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Check,
  PhoneCall,
  Clock,
  Sparkle,
  Flame,
  Droplets,
  Wind,
  SunMedium,
  Building2,
  CheckCheck
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { WA_GLOBAL_LINK } from '@/data/mockData';

interface DapurModel {
  id: number;
  name: string;
  badge: string;
  tagline: string;
  priceEst: string;
  duration: string;
  specs: {
    struktur: string;
    dinding: string;
    meja: string;
    atap: string;
    ventilasi: string;
    plumbing: string;
  };
  highlights: string[];
}

const DAPUR_MODELS: DapurModel[] = [
  {
    id: 1,
    name: 'Dapur Standar Minimalis L-Shape',
    badge: 'Paling Populer',
    tagline: 'Solusi cepat menutup sisa tanah 3x2.5m & 3x3m dengan meja cor kokoh anti amblas.',
    priceEst: 'Rp 8.500.000 - Rp 12.000.000',
    duration: '5 - 7 Hari Kerja',
    specs: {
      struktur: 'Cor Beton K-200 Bertulang Besi 8mm (Mandiri)',
      dinding: 'Bata Ringan Hebel 7.5cm Plester + Aci Weathershield',
      meja: 'Meja Cor L-Shape Granit Tile 60x60 + Sink Stainless Single Bowl',
      atap: 'Rangka Baja Ringan C75 + Spandek Pasir Redam Suara',
      ventilasi: 'Bovenlight Kaca Kisi & Jalur Sirkulasi Alami',
      plumbing: 'Instalasi Pipa Air Bersih 1/2" & Pipa Buang 3" Anti Sumbat'
    },
    highlights: [
      'Pondasi Rollag mandiri, bebas retak ke dinding rumah developer',
      'Sudah include 2 titik stop kontak kulkas & rice cooker',
      'Termasuk pembuangan puing & serah terima siap pakai',
      'Garansi konstruksi & kebocoran 365 hari'
    ]
  },
  {
    id: 2,
    name: 'Dapur Modern Full Keramik Backsplash',
    badge: 'Tampilan Bersih & Elegan',
    tagline: 'Kombinasi backsplash keramik subway tile dan kompor tanam tanam estetik.',
    priceEst: 'Rp 12.500.000 - Rp 16.000.000',
    duration: '7 - 10 Hari Kerja',
    specs: {
      struktur: 'Cor Beton K-225 Kolom Praktis + Ring Balok Tambahan',
      dinding: 'Hebel + Keramik Dinding Motif Subway / Marmer 30x60 Full',
      meja: 'Meja Cor Double Bowl Undermount + Lubang Khusus Kompor Tanam',
      atap: 'Baja Ringan + Spandek Pasir + Insulasi Alumunium Foil Bubble',
      ventilasi: 'Dudukan Cooker Hood / Exhaust Blower 8 Inch',
      plumbing: 'Kran Fleksibel Pull-Out Stainless 304 + Grease Trap Filter'
    },
    highlights: [
      'Dinding licin mudah dilap dari percikan minyak masakan',
      'Disediakan jalur tabung gas tertutup aman',
      'Plafon PVC tahan air dengan 4 titik spotlight LED',
      'Garansi konstruksi & kebocoran 365 hari'
    ]
  },
  {
    id: 3,
    name: 'Dapur Skylight Atap Buka-Tutup (Translucent Void)',
    badge: 'Anti Pengap & Hemat Listrik',
    tagline: 'Dapur terang benderang dengan void atap polikarbonat transparan + ventilasi aktif.',
    priceEst: 'Rp 14.000.000 - Rp 18.500.000',
    duration: '8 - 12 Hari Kerja',
    specs: {
      struktur: 'Cor Beton Kolom Kuat + Rangka Hollow Galvanis 4x8 Anti Karat',
      dinding: 'Bata Hebel Plester Cat Jotun Tough Shield',
      meja: 'Meja Cor L-Shape 2.4m Granit Hitam Nero Marquina',
      atap: 'Kombinasi Spandek Pasir + Hatch Polycarbonate Clear UV Protect',
      ventilasi: 'Mekanisme Kisi Louver Jalur Udara Panas Naik Otomatis',
      plumbing: 'Double Sink Jumbo + Jalur Pembuangan Kran Mesin Cuci'
    },
    highlights: [
      'Dapur tidak remang di siang hari tanpa menyalakan lampu',
      'Uap masakan otomatis keluar tanpa mengendap di dalam rumah',
      'Talang air cor beton dengan pelapis anti-bocor Aquaproof Pro',
      'Garansi kebocoran & struktur 365 hari penuh'
    ]
  },
  {
    id: 4,
    name: 'Dapur Kompak + Ruang Cuci Jemur Terpadu',
    badge: 'Fungsional 2-in-1',
    tagline: 'Pemanfaatan maksimal sisa lahan belakang untuk dapur, mesin cuci, dan area jemur.',
    priceEst: 'Rp 15.000.000 - Rp 21.000.000',
    duration: '10 - 14 Hari Kerja',
    specs: {
      struktur: 'Pondasi Cor Tapak Bertulang + Sloof Pengikat',
      dinding: 'Dinding Dapur Keramik & Dinding Jemuran Roster Angin Modern',
      meja: 'Meja Cor Dapur Kompak + Meja Dudukan Mesin Cuci Bebas Getaran',
      atap: 'Atap Buka-Tutup Manual (Sun Louvre / SolarTuff)',
      ventilasi: 'Area Terbuka Sebagian Berpagar Teralis Besi Pengaman',
      plumbing: 'Kran Ganda + Stop Kran Cuci + Floor Drain Anti Kecoa'
    },
    highlights: [
      'Pakaian kering sempurna tanpa terkena uap masakan',
      'Teralis besi hollow galvanis pengaman anti maling',
      'Tersedia stop kontak outdoor waterproof untuk mesin cuci',
      'Garansi konstruksi & pengerjaan 1 tahun penuh'
    ]
  }
];

export default function RenovDapurPage() {
  const [activeModelId, setActiveModelId] = useState<number>(1);
  const [activeView, setActiveView] = useState<'iso' | 'top' | 'front'>('iso');
  const [isSpecOpen, setIsSpecOpen] = useState<boolean>(true);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  const currentModel = DAPUR_MODELS.find(m => m.id === activeModelId) || DAPUR_MODELS[0];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-cyan-500 selection:text-white">
      <Navbar />

      <main className="flex-1 pt-20">
        
        {/* Sub-Header Value Bar */}
        <section className="w-full bg-cyan-950 text-white border-b border-cyan-900/60 py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-slate-300">
              <Link href="/" className="hover:text-cyan-400 transition-colors">Beranda</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              <Link href="/renov-rumah" className="hover:text-cyan-400 transition-colors">RenovRumah</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-cyan-400 font-bold">Dapur Belakang Subsidi (FLPP)</span>
            </div>
            
            <div className="flex flex-wrap items-center gap-3 font-semibold text-slate-200">
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-900/60 border border-cyan-700/50 text-cyan-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Garansi Konstruksi &amp; Bocor 365 Hari
              </span>
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-900/60 border border-cyan-700/50 text-cyan-300">
                <Clock className="w-3.5 h-3.5 text-amber-400" /> Pengerjaan Cepat 5-7 Hari
              </span>
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-900/60 border border-cyan-700/50 text-cyan-300">
                <Building2 className="w-3.5 h-3.5 text-cyan-400" /> Pondasi Mandiri Anti-Retak
              </span>
            </div>
          </div>
        </section>

        {/* Hero Section */}
        <section className="relative w-full bg-gradient-to-b from-slate-950 via-cyan-950 to-slate-900 text-white overflow-hidden py-14 lg:py-20">
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Spesialis Dapur Rumah Subsidi Tipe 30/60 &amp; 36/60</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.2]">
                  Tutup Sisa Tanah Belakang Jadi <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">Dapur Idaman Rapi &amp; Bebas Pengap</span>
                </h1>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                  Rumah subsidi standar developer umumnya memiliki tanah belakang terbuka tanpa dapur tertutup. Kami membangun dapur beton kokoh, wastafel tanam, dinding hebel diplester halus, dan talang anti-bocor tanpa merusak garansi struktur utama.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a 
                    href={`${WA_GLOBAL_LINK}?text=Halo%20RenovRumah,%20saya%20ingin%20jadwalkan%20survey%20gratis%20untuk%20dapur%20belakang%20rumah%20subsidi`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/25 transition-all hover:scale-105"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Jadwalkan Survey Gratis</span>
                  </a>

                  <a 
                    href="#autocad-simulator"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm backdrop-blur-md transition-all"
                  >
                    <Box className="w-4 h-4 text-cyan-400" />
                    <span>Simulasi AutoCAD 3D Dapur</span>
                  </a>

                  <a 
                    href="#galeri-dapur"
                    className="inline-flex items-center gap-1.5 px-4 py-3.5 text-slate-300 hover:text-cyan-400 font-semibold text-sm transition-colors"
                  >
                    <span>Foto Hasil Jadi</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800">
                  <div>
                    <span className="text-2xl font-extrabold text-cyan-400">300+</span>
                    <p className="text-xs text-slate-400 mt-0.5">Dapur FLPP Selesai</p>
                  </div>
                  <div>
                    <span className="text-2xl font-extrabold text-emerald-400">5-7 Hari</span>
                    <p className="text-xs text-slate-400 mt-0.5">Rata-rata Durasi Kerja</p>
                  </div>
                  <div>
                    <span className="text-2xl font-extrabold text-amber-400">100%</span>
                    <p className="text-xs text-slate-400 mt-0.5">Bahan SNI &amp; Garansi</p>
                  </div>
                </div>

              </div>

              {/* Hero Image Showcase Card */}
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-3xl overflow-hidden border border-cyan-500/30 shadow-2xl bg-slate-900 group">
                  <img 
                    src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80" 
                    alt="Dapur Belakang Minimalis Rumah Subsidi" 
                    className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col justify-end p-6">
                    <span className="px-2.5 py-1 rounded-md bg-cyan-600/90 text-white text-[11px] font-bold self-start mb-2">
                      Hasil Jadi RenovRumah di Serang
                    </span>
                    <h3 className="text-lg font-bold text-white">Dapur Cor Beton Granit + Void Atap</h3>
                    <p className="text-xs text-slate-300 mt-1">Perumahan Grand Pesona Kramatwatu Tipe 36/60</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 3D CAD Technical Simulation Section */}
        <section id="autocad-simulator" className="w-full bg-slate-950 text-white py-16 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2">
                  <Box className="w-4 h-4" />
                  <span>Interactive 3D Blueprint &amp; Structural Viewer</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Simulasi Teknis Dapur Belakang Rumah Subsidi
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
                  Pilih model struktur untuk melihat denah isometric, pondasi rollag mandiri hebel, kemiringan atap 12°, dan jalur pipa air buangan.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsSpecOpen(!isSpecOpen)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500 text-xs font-semibold text-slate-200 transition-colors self-start md:self-auto cursor-pointer"
              >
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>{isSpecOpen ? 'Sembunyikan Spesifikasi' : 'Tampilkan Spesifikasi Teknis'}</span>
              </button>
            </div>

            {/* Model Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-800 scrollbar-none">
              {DAPUR_MODELS.map((model) => (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => setActiveModelId(model.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 cursor-pointer ${
                    activeModelId === model.id
                      ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30 ring-2 ring-cyan-400/50'
                      : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  <span>{model.name}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-md ${
                    activeModelId === model.id ? 'bg-cyan-900 text-cyan-200' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {model.badge}
                  </span>
                </button>
              ))}
            </div>

            {/* CAD Simulator Box */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* CAD Canvas Area */}
              <div className={`${isSpecOpen ? 'lg:col-span-8' : 'lg:col-span-12'} bg-slate-900/90 rounded-3xl border border-slate-800 overflow-hidden relative shadow-2xl transition-all duration-300`}>
                
                {/* Viewport Top Bar */}
                <div className="px-5 py-3 bg-slate-950/80 border-b border-slate-800/80 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2 text-cyan-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>AUTOCAD_3D_VIEWPORT // {activeView.toUpperCase()} // MODEL_{currentModel.id}</span>
                  </div>
                  <span className="text-slate-500 hidden sm:inline">SKALA 1:25 STANDAR FLPP</span>
                </div>

                {/* Simulated Interactive SVG Canvas */}
                <div className="relative h-[380px] sm:h-[440px] flex items-center justify-center p-6 overflow-hidden bg-radial from-slate-900 via-slate-950 to-black">
                  
                  {/* Grid Lines */}
                  <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:20px_20px]" />

                  {/* Dynamic SVG Schematic */}
                  <motion.div 
                    key={`${activeModelId}-${activeView}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: zoomLevel }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <svg viewBox="0 0 800 460" className="w-full h-full max-h-[380px] drop-shadow-2xl">
                      {/* Base Outline */}
                      <polygon points="120,340 400,430 700,310 420,230" fill="none" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="4,4" />
                      
                      {/* Foundation Rollag */}
                      <polygon points="160,325 380,395 380,410 160,340" fill="#0284c7" fillOpacity="0.3" stroke="#38bdf8" strokeWidth="1.5" />
                      <polygon points="380,395 640,295 640,310 380,410" fill="#0369a1" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="1.5" />
                      
                      {/* Concrete Counter L-Shape */}
                      <polygon points="200,280 340,325 340,345 200,300" fill="#0891b2" fillOpacity="0.6" stroke="#22d3ee" strokeWidth="2" />
                      <polygon points="340,325 500,265 500,285 340,345" fill="#0e7490" fillOpacity="0.7" stroke="#22d3ee" strokeWidth="2" />
                      <polygon points="200,280 300,240 460,300 500,265 340,325" fill="#155e75" fillOpacity="0.85" stroke="#67e8f9" strokeWidth="2" />
                      
                      {/* Sink Bowl */}
                      <polygon points="240,272 290,253 325,266 275,285" fill="#020617" stroke="#38bdf8" strokeWidth="1.5" />
                      <ellipse cx="282" cy="270" rx="6" ry="3" fill="#38bdf8" />
                      
                      {/* Hebel Wall Structure */}
                      <line x1="160" y1="325" x2="160" y2="120" stroke="#38bdf8" strokeWidth="2" />
                      <line x1="640" y1="295" x2="640" y2="100" stroke="#38bdf8" strokeWidth="2" />
                      <line x1="420" y1="230" x2="420" y2="50" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3,3" />
                      
                      <polygon points="160,120 420,50 420,230 160,325" fill="#0f172a" fillOpacity="0.5" stroke="#0ea5e9" strokeWidth="1.2" />
                      <polygon points="420,50 640,100 640,295 420,230" fill="#1e293b" fillOpacity="0.45" stroke="#0ea5e9" strokeWidth="1.2" />
                      
                      {/* Roof Rafters & Skylight */}
                      <line x1="150" y1="110" x2="420" y2="40" stroke="#f59e0b" strokeWidth="2.5" />
                      <line x1="420" y1="40" x2="650" y2="90" stroke="#f59e0b" strokeWidth="2.5" />
                      
                      {activeModelId === 3 && (
                        <polygon points="380,75 510,100 480,125 350,100" fill="#38bdf8" fillOpacity="0.4" stroke="#67e8f9" strokeWidth="2" />
                      )}
                      
                      {/* Dimension Text */}
                      <text x="235" y="420" fill="#f43f5e" fontSize="12" fontWeight="700" fontFamily="sans-serif">PANJANG: 3.00 m</text>
                      <text x="540" y="390" fill="#f43f5e" fontSize="12" fontWeight="700" fontFamily="sans-serif">LEBAR: 2.50 m</text>
                      <text x="60" y="225" fill="#38bdf8" fontSize="12" fontWeight="700" fontFamily="sans-serif">TINGGI: 3.40 m</text>
                    </svg>
                  </motion.div>

                  {/* Viewport Control Tools Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-auto">
                    <div className="flex items-center gap-1.5 bg-slate-950/80 backdrop-blur-md p-1 rounded-xl border border-slate-800">
                      <button 
                        type="button"
                        onClick={() => setActiveView('iso')}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${activeView === 'iso' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'}`}
                      >
                        Isometric
                      </button>
                      <button 
                        type="button"
                        onClick={() => setActiveView('top')}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${activeView === 'top' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'}`}
                      >
                        Tampak Atas
                      </button>
                      <button 
                        type="button"
                        onClick={() => setActiveView('front')}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${activeView === 'front' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'}`}
                      >
                        Tampak Depan
                      </button>
                    </div>

                    <div className="flex items-center gap-1 bg-slate-950/80 backdrop-blur-md p-1 rounded-xl border border-slate-800">
                      <button 
                        type="button"
                        onClick={() => setZoomLevel(prev => Math.min(prev + 0.1, 1.4))}
                        className="w-7 h-7 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 flex items-center justify-center text-sm cursor-pointer"
                        title="Zoom In"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        type="button"
                        onClick={() => setZoomLevel(prev => Math.max(prev - 0.1, 0.7))}
                        className="w-7 h-7 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 flex items-center justify-center text-sm cursor-pointer"
                        title="Zoom Out"
                      >
                        <ZoomOut className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        type="button"
                        onClick={() => setZoomLevel(1)}
                        className="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white text-[11px] font-mono cursor-pointer"
                        title="Reset Zoom"
                      >
                        Reset
                      </button>
                    </div>
                  </div>

                </div>
              </div>

              {/* Technical Specifications Side Card */}
              {isSpecOpen && (
                <div className="lg:col-span-4 bg-slate-900/90 rounded-3xl p-6 border border-slate-800 space-y-5">
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider">Spesifikasi Detail</span>
                    <h3 className="text-lg font-bold text-white">{currentModel.name}</h3>
                    <p className="text-xs text-slate-400">{currentModel.tagline}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-cyan-950/50 border border-cyan-800/40 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Estimasi Biaya All-In</span>
                      <span className="text-sm font-extrabold text-cyan-300">{currentModel.priceEst}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Durasi Kerja</span>
                      <span className="text-xs font-bold text-emerald-400">{currentModel.duration}</span>
                    </div>
                  </div>

                  <div className="space-y-2.5 text-xs">
                    <div className="flex items-start gap-2.5 pb-2 border-b border-slate-800">
                      <CheckCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-200">Struktur: </span>
                        <span className="text-slate-400">{currentModel.specs.struktur}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 pb-2 border-b border-slate-800">
                      <CheckCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-200">Dinding: </span>
                        <span className="text-slate-400">{currentModel.specs.dinding}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 pb-2 border-b border-slate-800">
                      <CheckCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-200">Meja Cor: </span>
                        <span className="text-slate-400">{currentModel.specs.meja}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 pb-2 border-b border-slate-800">
                      <CheckCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-200">Atap: </span>
                        <span className="text-slate-400">{currentModel.specs.atap}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <a
                      href={`${WA_GLOBAL_LINK}?text=Halo%20RenovRumah,%20saya%20tertarik%20dengan%20${encodeURIComponent(currentModel.name)}%20(Estimasi%20${encodeURIComponent(currentModel.priceEst)})`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Konsultasikan Model Ini via WhatsApp</span>
                    </a>
                  </div>
                </div>
              )}

            </div>

          </div>
        </section>

        {/* Finished Gallery Section */}
        <section id="galeri-dapur" className="w-full bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            
            <div className="text-center max-w-3xl mx-auto space-y-2">
              <span className="text-xs font-bold text-cyan-700 uppercase tracking-wider bg-cyan-50 px-3 py-1 rounded-full border border-cyan-200">
                Portofolio Proyek Nyata
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Galeri Hasil Pengerjaan Dapur Rumah Subsidi Banten
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Dokumentasi foto asli sebelum dan sesudah renovasi di perumahan subsidi Serang, Cilegon, dan sekitarnya.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all group">
                <div className="h-56 relative overflow-hidden bg-slate-100">
                  <img 
                    src="https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=600&auto=format&fit=crop&q=80" 
                    alt="Dapur Minimalis Subway Tile" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-900/80 text-white text-[11px] font-bold backdrop-blur-sm">
                    Tipe 30/60 • Kramatwatu
                  </span>
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="font-bold text-slate-900 text-sm">Dapur Cor Granit Hitam + Subway Tile</h3>
                  <p className="text-xs text-slate-500">Pengerjaan 6 hari, sink ganda, exhaust fan otomatis.</p>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all group">
                <div className="h-56 relative overflow-hidden bg-slate-100">
                  <img 
                    src="https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=600&auto=format&fit=crop&q=80" 
                    alt="Dapur Skylight Void" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-900/80 text-white text-[11px] font-bold backdrop-blur-sm">
                    Tipe 36/60 • Ciruas
                  </span>
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="font-bold text-slate-900 text-sm">Dapur Terang Skylight Atap Buka-Tutup</h3>
                  <p className="text-xs text-slate-500">Ventilasi optimal bebas asap masak, pencahayaan alami 100%.</p>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all group">
                <div className="h-56 relative overflow-hidden bg-slate-100">
                  <img 
                    src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=600&auto=format&fit=crop&q=80" 
                    alt="Dapur dan Cuci Jemur" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-900/80 text-white text-[11px] font-bold backdrop-blur-sm">
                    Tipe 36/72 Hook • Kasemen
                  </span>
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="font-bold text-slate-900 text-sm">Dapur Kompak Terpadu Ruang Cuci</h3>
                  <p className="text-xs text-slate-500">Space saving untuk mesin cuci pintu depan dan jemuran lipat.</p>
                </div>
              </div>

            </div>

            {/* Bottom CTA Banner */}
            <div className="p-8 rounded-3xl bg-gradient-to-r from-cyan-900 to-teal-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
              <div className="space-y-2 text-center md:text-left">
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">Ingin Menutup Dapur Belakang Rumah Anda?</h3>
                <p className="text-xs sm:text-sm text-cyan-200 max-w-xl">
                  Dapatkan konsultasi ukuran gratis, survey lokasi tanpa dipungut biaya, dan RAB transparan sebelum pengerjaan.
                </p>
              </div>

              <a
                href={`${WA_GLOBAL_LINK}?text=Halo%20RenovRumah,%20saya%20ingin%20konsultasi%20gratis%20pembuatan%20dapur%20belakang%20rumah%20subsidi`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm rounded-2xl shadow-lg transition-all whitespace-nowrap hover:scale-105 flex items-center gap-2"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Konsultasi Dapur (WhatsApp)</span>
              </a>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
