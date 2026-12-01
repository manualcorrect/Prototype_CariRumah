'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  MessageCircle, 
  ChevronRight,
  Calendar,
  Layers,
  Box,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Sparkles,
  PhoneCall,
  Clock,
  Building2,
  CheckCheck,
  Umbrella,
  Sun,
  Shield,
  Maximize2
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { WA_GLOBAL_LINK } from '@/data/mockData';

interface KanopiModel {
  id: string;
  name: string;
  badge: string;
  roofType: string;
  frameType: string;
  pricePerMeter: string;
  estTotal: string;
  durability: string;
  heatReduction: string;
  noiseReduction: string;
  description: string;
  specs: string[];
}

const KANOPI_MODELS: KanopiModel[] = [
  {
    id: 'baja-spandek',
    name: '1. Rangka Baja Ringan + Spandek Pasir',
    badge: 'Paling Ekonomis & Cepat',
    roofType: 'Spandek Pasir Tebal 0.35mm (Redam Hujan)',
    frameType: 'Canal C75.75 Taso Anti-Karat SNI',
    pricePerMeter: 'Rp 275.000 / m²',
    estTotal: 'Rp 4.125.000 (Ukuran 3x5m)',
    durability: '10+ Tahun',
    heatReduction: '70% (Lapisan Pasir Vulkanik)',
    noiseReduction: '65% Lebih Senyap dari Spandek Polos',
    description: 'Pilihan terfavorit pemilik rumah subsidi. Pemasangan cepat 1-2 hari kerja tanpa las listrik berlebih, struktur kuat tumpuan dynabolt tahan angin kencang.',
    specs: [
      'Rangka Canal C75 tebal 0.75mm bersertifikat SNI',
      'Atap Spandek Pasir pilihan warna Hitam / Cokelat / Merah',
      'Talang air PVC tertutup anti tempias ke tetangga',
      'Penyangga dynabolt heavy duty ke balok beton',
      'Garansi kebocoran & struktur 1 tahun penuh'
    ]
  },
  {
    id: 'hollow-alderon',
    name: '2. Besi Hollow Galvanis + Alderon Double Layer (uPVC)',
    badge: 'Paling Adem & Premium',
    roofType: 'Alderon Double Layer Berongga Tebal 10mm (uPVC Premium)',
    frameType: 'Hollow Galvanis 40x80 & 40x60 Tebal 1.4mm Full Las',
    pricePerMeter: 'Rp 485.000 / m²',
    estTotal: 'Rp 7.275.000 (Ukuran 3x5m)',
    durability: '20+ Tahun',
    heatReduction: '92% (Ruang Carport Sangat Sejuk)',
    noiseReduction: '85% Sangat Senyap Saat Hujan Deras',
    description: 'Tampilan gagah & estetik mewah. Rongga udara ganda pada atap uPVC Alderon memblokir panas matahari secara maksimal sehingga mobil dan teras tetap sejuk.',
    specs: [
      'Rangka Hollow Galvanis 4x8 tebal 1.4mm finishing Epoxy Cat Hitam Doff',
      'Atap Alderon Twinwall uPVC Double Layer (Warna Putih / Biru Doff)',
      'Pengelasan full keliling rapi digerinda halus',
      'Talang air terintegrasi tersembunyi (Hidden Gutter)',
      'Garansi konstruksi 365 hari & garansi material pabrik'
    ]
  },
  {
    id: 'solartuff-clear',
    name: '3. Besi Hollow Minimalis + SolarTuff Flat Polycarbonate',
    badge: 'Pencahayaan Estetik Modern',
    roofType: 'SolarTuff Solid Flat 3mm Clear UV Protection',
    frameType: 'Hollow Galvanis 40x60 & 40x40 Estetik Modern',
    pricePerMeter: 'Rp 550.000 / m²',
    estTotal: 'Rp 8.250.000 (Ukuran 3x5m)',
    durability: '15+ Tahun',
    heatReduction: '75% (Dilengkapi Filter UV Block 99%)',
    noiseReduction: '70% Meredam Denting Air',
    description: 'Desain kanopi kaca minimalis gaya cluster modern Paramount Land. Ruang carport terang benderang dengan cahaya alami namun 100% terlindung dari sinar UV berbahaya.',
    specs: [
      'Material SolarTuff Solid flat 3mm bening kristal / grey tint',
      'Rangka besi hollow presisi simetris aksen minimalis',
      'Sealant silikon netral premium anti getas cuaca tropis',
      'Penyangga tiang ganda siku elegan',
      'Garansi kebocoran 1 tahun'
    ]
  },
  {
    id: 'mezzanine-rooftop',
    name: '4. Kanopi Mezzanine Balkon Rooftop 2 Lantai',
    badge: 'Upgrade Ruang Santai Tambahan',
    roofType: 'Lantai Kalsifloor 20mm + Vinyl Outdoor / Rumput Sintetis',
    frameType: 'Besi WF 150 / Hollow Galvanis 50x100 Tebal 2.0mm',
    pricePerMeter: 'Rp 1.150.000 / m²',
    estTotal: 'Rp 17.250.000 (Ukuran 3x5m)',
    durability: '25+ Tahun',
    heatReduction: '100% Terlindung di Bawah Mezzanine',
    noiseReduction: '95% Plat Solid Tebal',
    description: 'Memaksimalkan carport rumah subsidi menjadi area santai rooftop di atasnya dengan tangga putar minimalis dan railing pagar pengaman estetik.',
    specs: [
      'Struktur WF 150 / Hollow Heavy Duty daya topang hingga 450 kg/m²',
      'Lantai Kalsifloor tahan cuaca + railing besi pagar minimalis',
      'Sudah termasuk tangga akses besi trap kayu / bordes',
      'Plafon bawah terintegrasi lampu spotlight malam hari',
      'Garansi struktur 1 tahun'
    ]
  }
];

export default function RenovKanopiPage() {
  const [selectedModelId, setSelectedModelId] = useState<string>('hollow-alderon');
  const [activeCadView, setActiveCadView] = useState<'iso' | 'top' | 'front'>('iso');
  const [panjang, setPanjang] = useState<number>(5);
  const [lebar, setLebar] = useState<number>(3);

  const currentModel = KANOPI_MODELS.find(m => m.id === selectedModelId) || KANOPI_MODELS[1];
  const luasCarport = panjang * lebar;
  const unitRateNum = parseInt(currentModel.pricePerMeter.replace(/[^0-9]/g, ''), 10) || 450000;
  const estimatedCost = luasCarport * unitRateNum;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-cyan-500 selection:text-white">
      <Navbar />

      <main className="flex-1 pt-20">
        
        {/* Sub-Header Value Bar */}
        <section className="w-full bg-slate-900 text-white border-b border-slate-800 py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-slate-300">
              <Link href="/" className="hover:text-cyan-400 transition-colors">Beranda</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              <Link href="/renov-rumah" className="hover:text-cyan-400 transition-colors">RenovRumah</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-cyan-400 font-bold">Kanopi &amp; Carport Rumah Subsidi</span>
            </div>
            
            <div className="flex flex-wrap items-center gap-3 font-semibold text-slate-200">
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-cyan-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Tumpuan Dynabolt Anti-Retak Dinding
              </span>
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-cyan-300">
                <Clock className="w-3.5 h-3.5 text-amber-400" /> Pengerjaan Cepat 1-3 Hari
              </span>
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-cyan-300">
                <Umbrella className="w-3.5 h-3.5 text-cyan-400" /> Talang Tertutup Anti-Bocor Tetangga
              </span>
            </div>
          </div>
        </section>

        {/* Hero Section */}
        <section className="relative w-full bg-slate-950 text-white overflow-hidden py-14 lg:py-20">
          <div className="absolute inset-0 bg-cover bg-center opacity-25" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80')" }} />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-transparent" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Konstruksi Kanopi Presisi Carport Rumah Subsidi Tipe 30/60 &amp; 36/60</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
                Kanopi Carport Subsidi <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-amber-300">Kuat, Adem, Elegan &amp; Bebas Bocor</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Lindungi kendaraan dan teras rumah Anda dari panas terik dan hujan badai. Sistem rangka presisi tumpuan dynabolt khusus rumah subsidi tanpa merusak tiang developer, kemiringan optimal tahan angin kencang, dan talang tertutup rapi.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a 
                  href={`${WA_GLOBAL_LINK}?text=Halo%20RenovRumah,%20saya%20ingin%20jadwalkan%20survey%20gratis%20kanopi%20rumah%20subsidi`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/25 transition-all hover:scale-105"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Jadwalkan Survey Lokasi Gratis</span>
                </a>

                <a 
                  href="#autocad-viewer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm backdrop-blur-md transition-all"
                >
                  <Box className="w-4 h-4 text-cyan-400" />
                  <span>Simulasi AutoCAD 3D Kanopi</span>
                </a>

                <a 
                  href="#kalkulator-kanopi"
                  className="inline-flex items-center gap-1.5 px-4 py-3.5 text-slate-300 hover:text-cyan-400 font-semibold text-sm transition-colors"
                >
                  <span>Kalkulator Estimasi Biaya</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>

            </div>
          </div>
        </section>

        {/* 3D AutoCAD Technical Simulator Section */}
        <section id="autocad-viewer" className="w-full bg-slate-950 text-white py-16 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2">
                  <Box className="w-4 h-4" />
                  <span>Interactive 3D Structural Canopy Simulator</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Pilihan Konstruksi &amp; Material Kanopi Carport
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
                  Pilih tipe atap dan rangka di bawah untuk membandingkan spesifikasi teknis, daya redam panas, kekedapan suara hujan, dan ketahanan usia pakai.
                </p>
              </div>
            </div>

            {/* Model Switcher Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-800 scrollbar-none">
              {KANOPI_MODELS.map((model) => (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => setSelectedModelId(model.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 cursor-pointer ${
                    selectedModelId === model.id
                      ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30 ring-2 ring-cyan-400/50'
                      : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  <span>{model.name}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-md ${
                    selectedModelId === model.id ? 'bg-cyan-900 text-cyan-200' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {model.badge}
                  </span>
                </button>
              ))}
            </div>

            {/* CAD Simulator Viewport & Details */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* CAD Canvas */}
              <div className="lg:col-span-7 bg-slate-900/90 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
                
                <div className="px-5 py-3 bg-slate-950/80 border-b border-slate-800/80 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2 text-cyan-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>AUTOCAD_CANOPY_3D // {activeCadView.toUpperCase()} // REV_04</span>
                  </div>
                  <span className="text-slate-400 font-bold">{currentModel.pricePerMeter}</span>
                </div>

                <div className="relative h-[360px] sm:h-[420px] flex items-center justify-center p-6 bg-radial from-slate-900 via-slate-950 to-black overflow-hidden">
                  <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:20px_20px]" />

                  {/* SVG Blueprint */}
                  <motion.div 
                    key={`${selectedModelId}-${activeCadView}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <svg viewBox="0 0 800 440" className="w-full h-full max-h-[360px] drop-shadow-2xl">
                      {/* Ground Paving Outline */}
                      <polygon points="100,320 400,410 700,280 400,190" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.2" strokeDasharray="4,4" />
                      
                      {/* House Wall Reference */}
                      <polygon points="400,190 700,280 700,80 400,0" fill="#1e293b" fillOpacity="0.6" stroke="#38bdf8" strokeWidth="1.5" />
                      
                      {/* Canopy Frame Columns (Tiang Hollow / Baja) */}
                      <line x1="120" y1="310" x2="120" y2="150" stroke="#f59e0b" strokeWidth="4" />
                      <line x1="380" y1="390" x2="380" y2="230" stroke="#f59e0b" strokeWidth="4" />
                      
                      {/* Horizontal Beams */}
                      <line x1="120" y1="150" x2="380" y2="230" stroke="#f59e0b" strokeWidth="3.5" />
                      <line x1="120" y1="150" x2="420" y2="60" stroke="#f59e0b" strokeWidth="3" />
                      <line x1="380" y1="230" x2="680" y2="140" stroke="#f59e0b" strokeWidth="3" />
                      <line x1="420" y1="60" x2="680" y2="140" stroke="#f59e0b" strokeWidth="3" />
                      
                      {/* Roof Sheeting Plane */}
                      {selectedModelId === 'solartuff-clear' ? (
                        <polygon points="120,145 380,225 680,135 420,55" fill="#38bdf8" fillOpacity="0.4" stroke="#67e8f9" strokeWidth="2" />
                      ) : selectedModelId === 'hollow-alderon' ? (
                        <polygon points="120,145 380,225 680,135 420,55" fill="#0284c7" fillOpacity="0.75" stroke="#38bdf8" strokeWidth="2.5" />
                      ) : selectedModelId === 'mezzanine-rooftop' ? (
                        <>
                          <polygon points="120,145 380,225 680,135 420,55" fill="#10b981" fillOpacity="0.6" stroke="#34d399" strokeWidth="3" />
                          <polygon points="120,120 380,200 680,110 420,30" fill="none" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="3,3" />
                        </>
                      ) : (
                        <polygon points="120,145 380,225 680,135 420,55" fill="#334155" fillOpacity="0.8" stroke="#94a3b8" strokeWidth="2" />
                      )}

                      {/* Dimensions */}
                      <text x="230" y="380" fill="#f43f5e" fontSize="12" fontWeight="700">LEBAR: 3.00 m</text>
                      <text x="540" y="220" fill="#f43f5e" fontSize="12" fontWeight="700">PANJANG: 5.00 m</text>
                      <text x="50" y="230" fill="#38bdf8" fontSize="12" fontWeight="700">TINGGI: 3.20 m</text>
                    </svg>
                  </motion.div>

                  {/* View Controls */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-slate-950/80 backdrop-blur-md p-1 rounded-xl border border-slate-800">
                    <button 
                      type="button"
                      onClick={() => setActiveCadView('iso')}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${activeCadView === 'iso' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'}`}
                    >
                      Isometric 3D
                    </button>
                    <button 
                      type="button"
                      onClick={() => setActiveCadView('top')}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${activeCadView === 'top' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'}`}
                    >
                      Tampak Atas
                    </button>
                    <button 
                      type="button"
                      onClick={() => setActiveCadView('front')}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${activeCadView === 'front' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'}`}
                    >
                      Tampak Depan
                    </button>
                  </div>

                </div>
              </div>

              {/* Specs & Performance Metrics */}
              <div className="lg:col-span-5 space-y-4">
                <div className="bg-slate-900/90 rounded-3xl p-6 border border-slate-800 space-y-4">
                  <div>
                    <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider">{currentModel.badge}</span>
                    <h3 className="text-lg font-bold text-white mt-0.5">{currentModel.name}</h3>
                    <p className="text-xs text-slate-400 mt-1">{currentModel.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
                      <span className="text-[10px] text-slate-400 block font-semibold">Meredam Panas</span>
                      <span className="text-sm font-bold text-amber-400 mt-0.5 block">{currentModel.heatReduction}</span>
                    </div>
                    <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
                      <span className="text-[10px] text-slate-400 block font-semibold">Meredam Suara Hujan</span>
                      <span className="text-sm font-bold text-cyan-400 mt-0.5 block">{currentModel.noiseReduction}</span>
                    </div>
                    <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
                      <span className="text-[10px] text-slate-400 block font-semibold">Ketahanan Usia</span>
                      <span className="text-sm font-bold text-emerald-400 mt-0.5 block">{currentModel.durability}</span>
                    </div>
                    <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
                      <span className="text-[10px] text-slate-400 block font-semibold">Harga / Meter</span>
                      <span className="text-sm font-bold text-white mt-0.5 block">{currentModel.pricePerMeter}</span>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs pt-1">
                    <span className="font-bold text-slate-300 block text-[11px] uppercase tracking-wider">Item Termasuk (All-In):</span>
                    {currentModel.specs.map((spec, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span className="text-slate-300">{spec}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href={`${WA_GLOBAL_LINK}?text=Halo%20RenovRumah,%20saya%20tertarik%20dengan%20${encodeURIComponent(currentModel.name)}%20(${encodeURIComponent(currentModel.pricePerMeter)})`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Pilih &amp; Konsultasi Tipe Ini</span>
                  </a>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* Interactive Canopy Calculator */}
        <section id="kalkulator-kanopi" className="w-full bg-white py-16 border-t border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            
            <div className="text-center space-y-2">
              <span className="text-xs font-bold text-cyan-700 uppercase tracking-wider bg-cyan-50 px-3 py-1 rounded-full border border-cyan-200">
                Transparansi Biaya
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Kalkulator Estimasi Biaya Kanopi Carport Anda
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Sesuaikan dimensi sisa tanah carport rumah subsidi Anda untuk mendapatkan estimasi instan.
              </p>
            </div>

            <div className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    Panjang Carport (Meter): <span className="text-cyan-700 font-extrabold text-sm">{panjang} m</span>
                  </label>
                  <input 
                    type="range" 
                    min={3} 
                    max={7} 
                    step={0.5} 
                    value={panjang} 
                    onChange={(e) => setPanjang(parseFloat(e.target.value))}
                    className="w-full accent-cyan-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                    <span>3 m</span>
                    <span>5 m (Standar FLPP)</span>
                    <span>7 m</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    Lebar Carport (Meter): <span className="text-cyan-700 font-extrabold text-sm">{lebar} m</span>
                  </label>
                  <input 
                    type="range" 
                    min={2.5} 
                    max={5} 
                    step={0.5} 
                    value={lebar} 
                    onChange={(e) => setLebar(parseFloat(e.target.value))}
                    className="w-full accent-cyan-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                    <span>2.5 m</span>
                    <span>3 m (Standar FLPP)</span>
                    <span>5 m</span>
                  </div>
                </div>
              </div>

              {/* Result Card */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-cyan-900 to-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
                <div>
                  <span className="text-xs text-cyan-300 font-semibold block">Total Luas Area: {luasCarport} m² ({currentModel.name.split('.')[1]})</span>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                    Rp {estimatedCost.toLocaleString('id-ID')}
                  </div>
                  <span className="text-[11px] text-slate-300 mt-0.5 block">
                    *Termasuk material SNI, ongkos tukang, las, cat, dan garansi 1 tahun.
                  </span>
                </div>

                <a
                  href={`${WA_GLOBAL_LINK}?text=Halo%20RenovRumah,%20saya%20simulasi%20kanopi%20ukuran%20${panjang}x${lebar}m%20(${luasCarport}m2)%20tipe%20${encodeURIComponent(currentModel.name)}%20estimasi%20Rp%20${estimatedCost.toLocaleString('id-ID')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-all whitespace-nowrap hover:scale-105 flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Klaim Diskon &amp; Survey WA</span>
                </a>
              </div>

            </div>

          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
