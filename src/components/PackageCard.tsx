'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ServerPackage } from '@/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { formatPrice, formatBytes, formatDuration } from '@/utils/format';
import { Cpu, HardDrive, Clock, Star, Zap } from 'lucide-react';

interface PackageCardProps {
  package: ServerPackage;
}

const PackageCard: React.FC<PackageCardProps> = ({ package: pkg }) => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSelect = () => {
    setLoading(true);
    // Redirect to checkout page with package ID
    router.push(`/checkout?package=${pkg.id}`);
  };

  return (
    <Card 
      hover 
      className={`relative ${pkg.featured ? 'ring-2 ring-blue-500 shadow-lg' : ''}`}
    >
      {pkg.featured && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <div className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
            <Star className="h-3 w-3" />
            <span>Terpopuler</span>
          </div>
        </div>
      )}

      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl">{pkg.name}</CardTitle>
          {pkg.type === 'game' && (
            <div className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
              Game Server
            </div>
          )}
          {pkg.type === 'vps' && (
            <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
              VPS
            </div>
          )}
        </div>
        <CardDescription>{pkg.description}</CardDescription>
        <div className="flex items-baseline space-x-2">
          <span className="text-3xl font-bold text-gray-900">{formatPrice(pkg.price)}</span>
          <span className="text-gray-600">/{formatDuration(pkg.duration)}</span>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Specifications */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-100 p-1 rounded">
                <Cpu className="h-4 w-4 text-blue-600" />
              </div>
              <span className="text-sm text-gray-600">RAM</span>
            </div>
            <span className="font-medium">{formatBytes(pkg.ram * 1024 * 1024)}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="bg-green-100 p-1 rounded">
                <Cpu className="h-4 w-4 text-green-600" />
              </div>
              <span className="text-sm text-gray-600">CPU</span>
            </div>
            <span className="font-medium">{pkg.cpu} Core{pkg.cpu > 1 ? 's' : ''}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="bg-purple-100 p-1 rounded">
                <HardDrive className="h-4 w-4 text-purple-600" />
              </div>
              <span className="text-sm text-gray-600">Storage</span>
            </div>
            <span className="font-medium">{pkg.storage} GB SSD</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="bg-orange-100 p-1 rounded">
                <Clock className="h-4 w-4 text-orange-600" />
              </div>
              <span className="text-sm text-gray-600">Durasi</span>
            </div>
            <span className="font-medium">{formatDuration(pkg.duration)}</span>
          </div>
        </div>

        {/* Features */}
        <div className="pt-4 border-t border-gray-200">
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
              <span>Setup Otomatis</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
              <span>Panel Kontrol</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
              <span>Support 24/7</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
              <span>DDoS Protection</span>
            </li>
          </ul>
        </div>
      </CardContent>

      <CardFooter>
        <Button 
          className="w-full" 
          variant={pkg.featured ? 'primary' : 'outline'}
          onClick={handleSelect}
          loading={loading}
        >
          Pilih Paket
        </Button>
      </CardFooter>
    </Card>
  );
};

export default PackageCard;

