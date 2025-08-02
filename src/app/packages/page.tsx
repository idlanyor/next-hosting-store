import React from 'react';
import PackageCard from '@/components/PackageCard';
import { serverPackages } from '@/data/packages';

export default function PackagesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Pilih Paket Server Terbaik
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Dapatkan server gaming dan VPS berkualitas tinggi dengan performa optimal 
              dan dukungan 24/7. Mulai dari Rp 25.000/bulan.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {serverPackages.map((pkg) => (
            <PackageCard
              key={pkg.id}
              package={pkg}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

