'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, 
  MapPin, 
  Bed, 
  Bath, 
  Maximize, 
  MessageCircle, 
  ShieldCheck, 
  CreditCard, 
  Calendar, 
  ChevronRight,
  Download,
  PhoneCall,
  CheckCircle2,
  Sparkles,
  Layers,
  ArrowRight,
  Heart,
  Share2,
  SlidersHorizontal,
  Home,
  FileCheck2,
  Percent,
  Compass,
  CheckCheck,
  Car,
  Clock,
  Flame,
  Check,
  ChevronDown
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { WA_GLOBAL_LINK, SUBSIDY_HOUSES } from '@/data/mockData';

export default function GPKDetailPage() {
  const [activeTab, setActiveTab] = useState<'eksterior' | 'interior' | 'denah' | 'spek'>('eksterior');
  const [activeUpgrade, setActiveUpgrade] = useState<'standar' | 'upgrade-dapur' | 'upgrade-full'>('upgrade-dapur');
  const [tenorPilihan, setTenorPilihan] = useState<number>(20);

  const unitSpec = {
    title: "Grand Pesona Kramatwatu (GPK)",
    tagline: "Lovable Affordable Living at The Center of Banten — Gaya Paramount Land",
    type: "Tipe 36/60 (2 Kamar Tidur)",
    location: "Jl. Raya Serang-Cilegon KM 8, Kramatwatu, Kab. Serang, Banten",
    price: "Rp 166.000.000",
    priceNumber: 166000000,
    dp: "Rp 1.660.000 (1%)",
    installment: "Rp 1.050.000 / bln",
    bunga: "FLPP Flat 5% sampai Lunas (Hingga 20 Tahun)",
    landArea: 60,
    buildingArea: 36,
    bedrooms: 2,
    bathrooms: 1,
    ceilingHeight: "3.6 Meter (Plafon Sejuk & Sirkulasi Maksimal)",
    rowJalan: "Row 7 Meter (Paving Block Interlocking)",
    shm: "Sertifikat Hak Milik (SHM) Siap Balik Nama",
    developer: "PT Pesona Banten Propertindo",
    points: [
      "5 Menit ke Gerbang Tol Cilegon Timur & Serang Barat",
      "Plafon tinggi 3.6m sejuk alami tanpa harus langsung pasang pendingin ruangan",
      "Dinding bata hebel kokoh mandiri (Double Dinding antar tetangga)",
      "Kusen jendela alumunium anodized anti karat & anti rayap",
      "Rangka atap baja ringan bergaransi pabrik 10 tahun",
      "Sistem drainase tertutup elevasi +1.2m bebas genangan dan banjir",
      "Cluster satu gerbang (One Gate Security) dengan pos jaga 24 jam"
    ]
  };

  // Gallery tabs images
  const galleryImages = {
    eksterior: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&auto=format&fit=crop&q=80",
    interior: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&auto=format&fit=crop&q=80",
    denah: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80",
    spek: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&auto=format&fit=crop&q=80"
  };

  // Tenor simulation calculations
  const getSimulasi = (tenor: number) => {
    if (tenor === 10) return { cicilan: "Rp 1.760.000", totalBunga: "Rp 45.200.000" };
    if (tenor === 15) return { cicilan: "Rp 1.310.000", totalBunga: "Rp 69.800.000" };
    return { cicilan: "Rp 1.050.000", totalBunga: "Rp 86.000.000" };
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-cyan-500 selection:text-white">
      <Navbar />

      <main className="flex-1 pt-20">
        
        {/* Breadcrumb Navigation */}
        <section className="w-full bg-slate-900 text-white border-b border-slate-800 py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-slate-300">
              <Link href="/" className="hover:text-cyan-400 transition-colors">Beranda</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              <Link href="/rumah-subsidi" className="hover:text-cyan-400 transition-colors">Rumah Subsidi</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-cyan-400 font-bold">Grand Pesona Kramatwatu (GPK)</span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[11px] border border-emerald-500/30">
                Tahap 3 Open NUP • Sisa 14 Unit
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-300 font-semibold">Kramatwatu, Serang Barat</span>
            </div>
          </div>
        </section>

        {/* HERO SECTION: Paramount Land Showcase Style */}
        <section className="relative w-full bg-slate-950 text-white overflow-hidden py-10 lg:py-16">
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            
            {/* Header Title & Value Prop */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    Subfolder Desain GPK
                  </span>
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-bold uppercase tracking-wider">
                    Gaya Paramount Land
                  </span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                  Grand Pesona Kramatwatu <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-amber-300">(GPK)</span>
                </h1>
                <p className="text-xs sm:text-base text-slate-300">
                  {unitSpec.tagline}. Rasakan standar kemewahan cluster modern dengan skema kepemilikan subsidi FLPP resmi pemerintah. Plafon tinggi 3.6m, spesifikasi komersial, bebas banjir, serta 5 menit menuju gerbang tol.
                </p>
              </div>

              {/* Price Tag Pill */}
              <div className="p-5 rounded-3xl bg-gradient-to-br from-slate-900 to-cyan-950 border border-cyan-700/50 shadow-xl shrink-0">
                <span className="text-[10px] uppercase font-bold text-cyan-300 block tracking-wider">Angsuran Subsidi Flat 5%</span>
                <div className="text-2xl sm:text-3xl font-extrabold text-white mt-0.5">{unitSpec.installment}</div>
                <span className="text-xs text-slate-300 block mt-1">Harga Unit: <strong>{unitSpec.price}</strong> (DP 1%)</span>
              </div>
            </div>

            {/* Interactive Visual Showcase Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-[380px] sm:h-[480px]">
              {/* Main Visual */}
              <div className="md:col-span-8 relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 group">
                <img 
                  src={galleryImages[activeTab]} 
                  alt="GPK Visual Showcase" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent flex flex-col justify-end p-6">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-2.5 py-1 rounded-lg bg-cyan-600/90 text-white font-bold text-xs">
                      Tipe 36/60 Standar Cluster
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-slate-200 text-xs">
                      Plafon 3.6 Meter
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {activeTab === 'eksterior' && "Fasad Modern Scandinavian dengan Aksen Kayu Hangat"}
                    {activeTab === 'interior' && "Master Bedroom Luas 3.5m x 3.2m Berjendela Besar"}
                    {activeTab === 'denah' && "Layout Denah 3D Efisien 2 Kamar + Carport Luas"}
                    {activeTab === 'spek' && "Konstruksi Bata Hebel Mandiri & Rangka Baja Ringan SNI"}
                  </h3>
                </div>

                {/* Tab Switcher on Bottom-Right */}
                <div className="absolute top-4 right-4 flex bg-slate-900/80 backdrop-blur-md p-1.5 rounded-2xl border border-slate-700/60 shadow-lg">
                  <button
                    onClick={() => setActiveTab('eksterior')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      activeTab === 'eksterior' ? 'bg-cyan-600 text-white shadow' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Eksterior
                  </button>
                  <button
                    onClick={() => setActiveTab('interior')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      activeTab === 'interior' ? 'bg-cyan-600 text-white shadow' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Interior
                  </button>
                  <button
                    onClick={() => setActiveTab('denah')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      activeTab === 'denah' ? 'bg-cyan-600 text-white shadow' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Denah
                  </button>
                  <button
                    onClick={() => setActiveTab('spek')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      activeTab === 'spek' ? 'bg-cyan-600 text-white shadow' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Spek
                  </button>
                </div>
              </div>

              {/* Side Metric Bento Panels */}
              <div className="md:col-span-4 flex flex-col gap-4">
                <div className="flex-1 bg-gradient-to-br from-slate-900 to-slate-950 p-6 rounded-3xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Lokasi & Aksesibilitas</span>
                    <h4 className="text-base font-bold text-white mt-1">Poros Serang–Cilegon</h4>
                    <p className="text-xs text-slate-400 mt-1">Hanya 5 menit menuju Gerbang Tol Cilegon Timur & Tol Serang Barat. Dekat Stasiun KAI Kramatwatu.</p>
                  </div>
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-bold text-cyan-400">
                    <span>Row Jalan 7 Meter Paving</span>
                    <span>SHM Ready</span>
                  </div>
                </div>

                <div className="flex-1 bg-gradient-to-br from-cyan-950/60 to-slate-900 p-6 rounded-3xl border border-cyan-800/40 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-cyan-400 tracking-wider">Bebas Banjir & Aman</span>
                    <h4 className="text-base font-bold text-white mt-1">One Gate System & Bio-Drainase</h4>
                    <p className="text-xs text-slate-300 mt-1">Elevasi tanah +1.2m di atas jalan raya utama. Pengawasan pos satpam dan CCTV 24 jam.</p>
                  </div>
                  <a 
                    href={`${WA_GLOBAL_LINK}?text=Halo%20CariRumah,%20saya%20ingin%20jadwalkan%20survey%20lokasi%20Grand%20Pesona%20Kramatwatu%20(GPK)`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs text-center shadow-lg transition-all flex items-center justify-center gap-1.5"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Jadwalkan Survey Lokasi (WA)</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Metrics Strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Angsuran Tetap</span>
                  <span className="text-sm font-extrabold text-white">Rp 1,05 Jt / bln</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <Percent className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Bunga Subsidi FLPP</span>
                  <span className="text-sm font-extrabold text-white">Fixed 5% s/d 20 Thn</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                  <Maximize className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Tipe Bangunan</span>
                  <span className="text-sm font-extrabold text-white">36/60 m² (2 KT, 1 KM)</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
                  <Car className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Akses Tol</span>
                  <span className="text-sm font-extrabold text-white">5 Menit Tol Serang/Clg</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* SECTION: SPESIFIKASI DETAIL & KEUNGGULAN KONSTRUKSI */}
        <section className="py-14 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold text-cyan-600 uppercase tracking-wider">Spesifikasi Komersial</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Kualitas Material di Atas Standar Rumah Subsidi Biasa
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Pondasi kokoh, dinding bata hebel terpisah antar tetangga, serta lantai granit 60x60 memberikan kesan hunian mewah dan nyaman jangka panjang.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 text-cyan-700 font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                  <span>Struktur & Pondasi</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Batu kali, sloof dan kolom cor beton bertulang dengan pembesian standar SNI tahan getaran gempa.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 text-cyan-700 font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                  <span>Dinding Double Hebel</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Bata ringan hebel tebal 10cm dipasang double mandiri. Privasi terjaga, kedap suara, dan tidak menempel dinding sebelah.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 text-cyan-700 font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                  <span>Plafon Tinggi 3.6 Meter</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Rangka hollow galvanis dengan gypsum board 9mm. Menghasilkan sirkulasi udara sejuk bebas pengap sepanjang hari.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 text-cyan-700 font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                  <span>Lantai Granit Tile 60x60</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Homogeneous tile mengkilap elegan, mudah dibersihkan, tahan gores, dan tidak mudah buram.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 text-cyan-700 font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                  <span>Kusen & Pintu Solid</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Kusen jendela aluminium anodized warna hitam/anthracite anti-rayap dan tahan air hujan tanpa lapuk.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 text-cyan-700 font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                  <span>Sanitasi & Sumber Air</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Kloset duduk merk TOTO/American Standard setara, shower mandi, serta sumur bor jet pump dengan air tawar jernih.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: PAKET TERIMA KUNCI SIAP HUNI */}
        <section className="py-14 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold text-cyan-600 uppercase tracking-wider">Layanan RenovRumah Terpadu</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Pilihan Paket Terima Kunci Rumah Siap Huni
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Beli rumah subsidi langsung terima rapi dengan opsi upgrade dapur belakang cor dan kanopi carport tanpa repot cari tukang sendiri.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Paket 1: Standar Bawaan Developer */}
              <div 
                onClick={() => setActiveUpgrade('standar')}
                className={`p-6 rounded-3xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                  activeUpgrade === 'standar' 
                    ? 'border-cyan-600 bg-white shadow-xl ring-2 ring-cyan-600/20' 
                    : 'border-slate-200 bg-white/70 hover:border-slate-300'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                      Standar FLPP
                    </span>
                    {activeUpgrade === 'standar' && <CheckCircle2 className="w-5 h-5 text-cyan-600" />}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Unit Standar Bawaan</h3>
                    <p className="text-xs text-slate-500 mt-1">Sesuai serah terima standar developer.</p>
                  </div>
                  <div className="text-xl font-extrabold text-slate-900">
                    Rp 166.000.000
                  </div>
                  <ul className="text-xs text-slate-600 space-y-2 pt-2 border-t border-slate-100">
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-600" /> 2 Kamar Tidur + 1 Kamar Mandi</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-600" /> Lantai Granit 60x60</li>
                    <li className="flex items-center gap-2 text-slate-400">✕ Belum ada dapur tertutup (sisa tanah)</li>
                    <li className="flex items-center gap-2 text-slate-400">✕ Belum ada kanopi carport</li>
                  </ul>
                </div>
                <div className="pt-6">
                  <button className={`w-full py-2.5 rounded-xl font-bold text-xs ${
                    activeUpgrade === 'standar' ? 'bg-cyan-600 text-white' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {activeUpgrade === 'standar' ? 'Pilihan Terpilih' : 'Pilih Paket Ini'}
                  </button>
                </div>
              </div>

              {/* Paket 2: Subsidi + Dapur Belakang (Rekomendasi) */}
              <div 
                onClick={() => setActiveUpgrade('upgrade-dapur')}
                className={`p-6 rounded-3xl border-2 transition-all cursor-pointer flex flex-col justify-between relative ${
                  activeUpgrade === 'upgrade-dapur' 
                    ? 'border-emerald-600 bg-white shadow-xl ring-2 ring-emerald-600/20' 
                    : 'border-slate-200 bg-white/70 hover:border-slate-300'
                }`}
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-emerald-600 text-white font-bold text-[10px] uppercase rounded-full shadow-md tracking-wider">
                  Paling Banyak Dipilih
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700">
                      Siap Huni + Dapur
                    </span>
                    {activeUpgrade === 'upgrade-dapur' && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Unit + Dapur Belakang Cor</h3>
                    <p className="text-xs text-slate-500 mt-1">Dapur langsung tertutup rapi saat serah terima.</p>
                  </div>
                  <div>
                    <div className="text-xl font-extrabold text-emerald-700">
                      Rp 166.000.000 <span className="text-xs text-slate-500 font-normal">+ Rp 14.500.000 (Renov)</span>
                    </div>
                    <span className="text-[11px] text-emerald-600 font-semibold">Bisa dicicil atau cash bertahap</span>
                  </div>
                  <ul className="text-xs text-slate-600 space-y-2 pt-2 border-t border-slate-100">
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-600" /> Semua spek unit standar GPK</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-600" /> Meja dapur cor beton L-Shape 2.5m</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-600" /> Kitchen sink stainless + kran leher angsa</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-600" /> Atap spandek lapis peredam & dinding keliling</li>
                  </ul>
                </div>
                <div className="pt-6">
                  <button className={`w-full py-2.5 rounded-xl font-bold text-xs ${
                    activeUpgrade === 'upgrade-dapur' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {activeUpgrade === 'upgrade-dapur' ? 'Pilihan Terpilih' : 'Pilih Paket Ini'}
                  </button>
                </div>
              </div>

              {/* Paket 3: Komplit Dapur + Kanopi */}
              <div 
                onClick={() => setActiveUpgrade('upgrade-full')}
                className={`p-6 rounded-3xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                  activeUpgrade === 'upgrade-full' 
                    ? 'border-cyan-600 bg-white shadow-xl ring-2 ring-cyan-600/20' 
                    : 'border-slate-200 bg-white/70 hover:border-slate-300'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-cyan-50 text-cyan-700">
                      Paket Sultan Subsidi
                    </span>
                    {activeUpgrade === 'upgrade-full' && <CheckCircle2 className="w-5 h-5 text-cyan-600" />}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Komplit Dapur + Kanopi Carport</h3>
                    <p className="text-xs text-slate-500 mt-1">Tinggal bawa koper & perabotan rumah tangga.</p>
                  </div>
                  <div>
                    <div className="text-xl font-extrabold text-cyan-700">
                      Rp 166.000.000 <span className="text-xs text-slate-500 font-normal">+ Rp 23.000.000 (Renov)</span>
                    </div>
                    <span className="text-[11px] text-cyan-600 font-semibold">Mobil & motor langsung aman teduh</span>
                  </div>
                  <ul className="text-xs text-slate-600 space-y-2 pt-2 border-t border-slate-100">
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-600" /> Semua spek unit + Dapur Belakang Cor</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-600" /> Kanopi carport besi hollow galvanis 4x6</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-600" /> Atap Alderon uPVC double layer anti-panas</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-600" /> Garansi kebocoran & struktur 1 tahun</li>
                  </ul>
                </div>
                <div className="pt-6">
                  <button className={`w-full py-2.5 rounded-xl font-bold text-xs ${
                    activeUpgrade === 'upgrade-full' ? 'bg-cyan-600 text-white' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {activeUpgrade === 'upgrade-full' ? 'Pilihan Terpilih' : 'Pilih Paket Ini'}
                  </button>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION: SIMULASI ANGSURAN KPR FLPP TETAP */}
        <section className="py-14 bg-white border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-2">
              <span className="text-xs font-bold text-cyan-600 uppercase tracking-wider">Simulasi Pembiayaan Bank</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Perhitungan Angsuran Flat 5% Hingga Lunas
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Didukung oleh Bank BTN, BRI, BNI, dan Bank Mandiri penyalur KPR Sejahtera FLPP resmi.
              </p>
            </div>

            <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
                <div>
                  <span className="text-xs text-slate-400 uppercase font-semibold">Plafon Pembiayaan FLPP</span>
                  <div className="text-2xl font-extrabold text-white">Rp 164.340.000</div>
                  <span className="text-xs text-slate-400">Harga Rp 166.000.000 dikurangi DP 1% (Rp 1.660.000)</span>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-xs text-slate-400 uppercase font-semibold">Estimasi Cicilan per Bulan</span>
                  <div className="text-3xl font-extrabold text-emerald-400">
                    {getSimulasi(tenorPilihan).cicilan}
                    <span className="text-xs text-slate-300 font-normal"> / bln</span>
                  </div>
                  <span className="text-[11px] text-emerald-300 font-medium">Bunga tetap 5% flat tidak pernah naik</span>
                </div>
              </div>

              {/* Tenor Selector Chips */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                  Pilih Jangka Waktu Tenor KPR
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[10, 15, 20].map((t) => (
                    <button
                      key={t}
                      onClick={() => setTenorPilihan(t)}
                      className={`py-3 px-4 rounded-2xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                        tenorPilihan === t
                          ? 'bg-cyan-600 border-cyan-400 text-white shadow-lg'
                          : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {t} Tahun ({getSimulasi(t).cicilan})
                    </button>
                  ))}
                </div>
              </div>

              {/* CTA button to WhatsApp with simulation summary */}
              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <a
                  href={`${WA_GLOBAL_LINK}?text=Halo%20CariRumah,%20saya%20tertarik%20dengan%20Grand%20Pesona%20Kramatwatu%20(GPK)%20dengan%20pilihan%20Tenor%20${tenorPilihan}%20Tahun%20(Cicilan%20${getSimulasi(tenorPilihan).cicilan})`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm text-center shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Ajukan Konsultasi KPR Unit Ini via WA</span>
                </a>
                <Link
                  href="/rumah-subsidi"
                  className="py-3.5 px-6 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm text-center border border-slate-700 transition-all flex items-center justify-center gap-2"
                >
                  <span>Lihat Unit Lainnya</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
