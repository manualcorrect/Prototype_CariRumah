'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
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
  Home,
  FileCheck2,
  Percent,
  CheckCheck,
  Calculator,
  AlertCircle,
  FileText,
  UserCheck
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { WA_GLOBAL_LINK, TAKEOVER_HOUSES } from '@/data/mockData';

export default function TakeoverDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  
  // Find listing or fallback to sample
  const listing = TAKEOVER_HOUSES.find(h => h.id === id) || TAKEOVER_HOUSES[0];

  const [activePhoto, setActivePhoto] = useState<number>(0);
  const [tenorPilihan, setTenorPilihan] = useState<number>(10);

  const samplePhotos = [
    listing.imageUrl || "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80"
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-cyan-500 selection:text-white">
      <Navbar />

      <main className="flex-1 pt-20">
        
        {/* Top Breadcrumbs */}
        <section className="w-full bg-slate-900 text-white border-b border-slate-800 py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-slate-300">
              <Link href="/" className="hover:text-cyan-400 transition-colors">Beranda</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              <Link href="/takeover" className="hover:text-cyan-400 transition-colors">Takeover KPR</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-cyan-400 font-bold truncate max-w-xs">{listing.title}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 font-bold text-[11px] border border-teal-500/30 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Akta Notaris PPAT Resmi
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-300 font-semibold">{listing.kecamatan}, {listing.kabupaten}</span>
            </div>
          </div>
        </section>

        {/* Listing Main Content */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          
          {/* Header Info */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 font-bold text-xs">
                  {listing.bankOrigin}
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Kolektibilitas Lancar (Kol 1)
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold text-xs">
                  ID: #{listing.id.toUpperCase()}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {listing.title}
              </h1>

              <div className="flex items-center gap-2 text-sm text-slate-600">
                <MapPin className="w-4 h-4 text-cyan-600 shrink-0" />
                <span>{listing.kecamatan}, {listing.kabupaten}, Banten</span>
              </div>
            </div>

            {/* Price Box */}
            <div className="p-5 rounded-3xl bg-slate-900 text-white shadow-xl space-y-2 min-w-[280px]">
              <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider block">Biaya Pengganti DP</span>
              <div className="text-3xl font-extrabold text-white">{listing.takeoverDp}</div>
              <div className="text-xs text-slate-300 pt-2 border-t border-slate-800 space-y-1">
                <div className="flex justify-between">
                  <span>Cicilan Berjalan:</span>
                  <span className="font-bold text-cyan-300">{listing.monthlyInstallment}</span>
                </div>
                <div className="flex justify-between">
                  <span>Sisa Tenor:</span>
                  <span className="font-bold text-slate-200">{listing.remainingTenor}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Photo Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[360px] sm:h-[460px]">
            <div className="md:col-span-2 md:row-span-2 relative rounded-3xl overflow-hidden bg-slate-900 shadow-md">
              <img 
                src={samplePhotos[0]} 
                alt={listing.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute bottom-4 left-4 px-3 py-1 rounded-lg bg-black/70 text-white text-xs font-bold backdrop-blur-sm">
                Fasad Rumah &amp; Carport
              </span>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-slate-900 shadow-md hidden sm:block">
              <img 
                src={samplePhotos[1]} 
                alt="Dapur Tertutup"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-black/70 text-white text-[10px] backdrop-blur-sm">
                Dapur Tertutup
              </span>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-slate-900 shadow-md hidden sm:block">
              <img 
                src={samplePhotos[2]} 
                alt="Ruang Tamu"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-black/70 text-white text-[10px] backdrop-blur-sm">
                Ruang Tamu
              </span>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-slate-900 shadow-md hidden sm:block">
              <img 
                src={samplePhotos[3]} 
                alt="Kanopi Carport"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-black/70 text-white text-[10px] backdrop-blur-sm">
                Kanopi &amp; Jalan Row
              </span>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-slate-900 shadow-md flex items-center justify-center p-4 text-center">
              <div className="space-y-2">
                <span className="text-xs font-bold text-cyan-400 block">Ingin Video Virtual Tour?</span>
                <a
                  href={`${WA_GLOBAL_LINK}?text=Halo%20CariRumah,%20saya%20minta%20video%20tour%20listing%20Takeover%20${encodeURIComponent(listing.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Request Video WA</span>
                </a>
              </div>
            </div>
          </div>

          {/* Details & Specs Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Col: Specs & Legal Explanation */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Key Amenities */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                <h2 className="text-base font-bold text-slate-900 mb-4">Spesifikasi Fisik Rumah</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
                    <Maximize className="w-5 h-5 text-cyan-600" />
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">LT / LB</span>
                      <span className="font-bold text-slate-800 text-xs">{listing.landArea} m² / {listing.buildingArea} m²</span>
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
                    <Bed className="w-5 h-5 text-cyan-600" />
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Kamar Tidur</span>
                      <span className="font-bold text-slate-800 text-xs">{listing.bedrooms} Kamar</span>
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
                    <Bath className="w-5 h-5 text-cyan-600" />
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Kamar Mandi</span>
                      <span className="font-bold text-slate-800 text-xs">{listing.bathrooms} Kamar</span>
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
                    <Home className="w-5 h-5 text-cyan-600" />
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Tipe Bangunan</span>
                      <span className="font-bold text-slate-800 text-xs">{listing.type}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Legal Process & Security */}
              <div className="bg-gradient-to-br from-slate-900 to-cyan-950 text-white rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
                <div className="flex items-center gap-2 text-cyan-400">
                  <ShieldCheck className="w-6 h-6 text-teal-400" />
                  <h3 className="text-lg font-bold text-white">Alur Legalitas Oper Kredit Resmi Notaris PPAT</h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Proses pengalihan hak kepemilikan dilakukan secara legal dan aman di hadapan Notaris rekanan resmi di Banten, mencakup pembuatan:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                  <div className="p-3 rounded-2xl bg-white/10 border border-white/10 flex items-start gap-2">
                    <FileCheck2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Akta Pengikatan Jual Beli (PPJB):</strong> Hak peralihan kepemilikan mutlak.</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-white/10 border border-white/10 flex items-start gap-2">
                    <FileCheck2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Surat Kuasa Pengambilan Sertifikat (SKPS):</strong> Otorisasi pengambilan SHM di Bank.</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-white/10 border border-white/10 flex items-start gap-2">
                    <FileCheck2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Surat Kuasa Menjual:</strong> Menjamin hak jual kembali tanpa pemilik lama.</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-white/10 border border-white/10 flex items-start gap-2">
                    <FileCheck2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Serah Terima Kunci Instan:</strong> Rumah langsung dapat dihuni saat itu juga.</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Col: Booking & WhatsApp Consultation Card */}
            <div className="lg:col-span-4 space-y-5">
              
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-base font-bold text-slate-900">Tertarik dengan Unit Ini?</h3>
                <p className="text-xs text-slate-600">
                  Konsultasikan jadwal survey fisik dan pengecekan berkas legalitas bersama konsultan resmi CariRumah.
                </p>

                <div className="space-y-2.5">
                  <a
                    href={`${WA_GLOBAL_LINK}?text=Halo%20CariRumah,%20saya%20ingin%20jadwalkan%20survey%20lokasi%20Takeover%20${encodeURIComponent(listing.title)}%20(DP%20${encodeURIComponent(listing.takeoverDp)})`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-2xl shadow-md transition-all hover:scale-105"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Jadwalkan Survey Lokasi (WA)</span>
                  </a>

                  <a
                    href={`${WA_GLOBAL_LINK}?text=Halo%20CariRumah,%20saya%20minta%20rincian%20notaris%20dan%20angsuran%20Takeover%20${encodeURIComponent(listing.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs rounded-2xl transition-colors border border-slate-200"
                  >
                    <FileText className="w-4 h-4 text-slate-600" />
                    <span>Cek Rincian Biaya Notaris</span>
                  </a>
                </div>

                <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-[11px] text-amber-800 space-y-1">
                  <div className="flex items-center gap-1 font-bold">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-700" />
                    <span>Perhatian Calon Pembeli</span>
                  </div>
                  <p>
                    Unit takeover sangat diminati karena tidak perlu BI Checking baru. Jadwalkan survey sesegera mungkin sebelum di-booking peminat lain.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </section>

      </main>

      <Footer />
    </div>
  );
}
