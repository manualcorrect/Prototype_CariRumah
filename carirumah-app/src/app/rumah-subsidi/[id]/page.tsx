'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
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
  ArrowRight,
  Home,
  FileCheck2,
  Percent,
  Check,
  CheckCheck
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { SUBSIDY_HOUSES, WA_GLOBAL_LINK, SubsidyHouse } from '@/data/mockData';
import GPKDetailPage from '../gpk/page';

export default function SubsidyHouseDetailPage() {
  const params = useParams();
  const rawId = (params?.id as string) || '';

  // If the id is gpk or sub-gpk, render the full dedicated GPK design page!
  if (rawId.toLowerCase() === 'gpk' || rawId.toLowerCase() === 'sub-gpk') {
    return <GPKDetailPage />;
  }

  // Find house by id or slug
  const house: SubsidyHouse | undefined = SUBSIDY_HOUSES.find(
    h => h.id.toLowerCase() === rawId.toLowerCase() || h.slug?.toLowerCase() === rawId.toLowerCase()
  ) || SUBSIDY_HOUSES[0];

  const [tenor, setTenor] = useState<number>(20);

  // Tenor simulation
  const getTenorCicilan = (t: number) => {
    if (t === 10) return "Rp 1.760.000";
    if (t === 15) return "Rp 1.310.000";
    return house.installment;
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
              <span className="text-slate-400">{house.kecamatan}</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-cyan-400 font-bold">{house.title}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[11px] border border-emerald-500/30">
                Unit Subsidi FLPP Resmi
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-300 font-semibold">{house.location}</span>
            </div>
          </div>
        </section>

        {/* Hero Section */}
        <section className="bg-white border-b border-slate-200 py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Photo Showcase */}
              <div className="lg:col-span-7 space-y-4">
                <div className="relative h-[340px] sm:h-[420px] rounded-3xl overflow-hidden bg-slate-100 shadow-md">
                  <img
                    src={house.imageUrl}
                    alt={house.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    {house.tags.map((tag, idx) => (
                      <span key={idx} className="px-3 py-1 bg-slate-900/80 backdrop-blur-md text-white text-xs font-bold rounded-xl shadow-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg border border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Harga Subsidi FLPP</span>
                    <span className="text-base sm:text-lg font-extrabold text-slate-900">{house.price}</span>
                  </div>
                </div>
              </div>

              {/* Unit Info & Fast Actions */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-cyan-700 font-semibold mb-2">
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span>{house.location}</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                    {house.title}
                  </h1>
                  <p className="text-xs text-slate-500 mt-1">
                    Dikembangkan oleh pengembang resmi: <strong className="text-slate-800">{house.developer}</strong>
                  </p>
                </div>

                {/* Specs Box */}
                <div className="grid grid-cols-3 gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-center">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Kamar Tidur</span>
                    <span className="text-sm font-extrabold text-slate-900 flex items-center justify-center gap-1 mt-0.5">
                      <Bed className="w-4 h-4 text-cyan-600" /> {house.bedrooms} KT
                    </span>
                  </div>
                  <div className="border-x border-slate-200">
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Kamar Mandi</span>
                    <span className="text-sm font-extrabold text-slate-900 flex items-center justify-center gap-1 mt-0.5">
                      <Bath className="w-4 h-4 text-cyan-600" /> {house.bathrooms} KM
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Luas Tanah/Bgn</span>
                    <span className="text-sm font-extrabold text-slate-900 flex items-center justify-center gap-1 mt-0.5">
                      <Maximize className="w-4 h-4 text-cyan-600" /> {house.buildingArea}/{house.landArea} m²
                    </span>
                  </div>
                </div>

                {/* Cicilan Card */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-cyan-900 to-slate-950 text-white shadow-xl space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-cyan-300 font-bold uppercase tracking-wider block">Estimasi Angsuran Flat</span>
                      <div className="text-2xl font-extrabold text-white mt-0.5">{getTenorCicilan(tenor)} / bln</div>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 font-bold text-xs border border-emerald-500/30">
                      Bunga 5% Flat
                    </span>
                  </div>

                  {/* Tenor buttons */}
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800">
                    {[10, 15, 20].map((t) => (
                      <button
                        key={t}
                        onClick={() => setTenor(t)}
                        className={`py-2 rounded-xl text-xs font-bold transition-all ${
                          tenor === t ? 'bg-cyan-600 text-white shadow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        {t} Thn
                      </button>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex flex-col gap-2">
                    <a
                      href={`${WA_GLOBAL_LINK}?text=Halo%20CariRumah,%20saya%20tertarik%20konsultasi%20unit%20Rumah%20Subsidi%20${encodeURIComponent(house.title)}%20di%20${encodeURIComponent(house.location)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs text-center shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Konsultasi & Survey via WhatsApp</span>
                    </a>
                    <Link
                      href="/rumah-subsidi"
                      className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs text-center transition-all"
                    >
                      Kembali ke Katalog Subsidi
                    </Link>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* Info Tambahan */}
        <section className="py-12 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6">
              <h3 className="text-lg font-bold text-slate-900">Tentang Proyek {house.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Unit perumahan subsidi FLPP resmi yang terdaftar di wilayah {house.location}. Memiliki fasilitas lingkungan cluster, akses jalan memadai, jaringan air bersih, dan listrik PLN terpasang. Legalitas sertifikat dan IMB/PBG terverifikasi dengan pendampingan Notaris PPAT legal.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-xs">
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Sertifikat SHM Terjamin</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>KPR Subsidi Bank BTN/BRI</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Bebas PPN Pemerintah</span>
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
