'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  CreditCard, 
  Server, 
  CheckCircle, 
  AlertCircle,
  ArrowLeft,
  Cpu,
  HardDrive,
  Clock
} from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { useAuth } from '@/lib/AuthContext';
import { getPackageById } from '@/data/packages';
import { formatPrice, formatBytes, formatDuration } from '@/utils/format';

const CheckoutPage = () => {
  const [serverName, setServerName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [orderDetails, setOrderDetails] = useState<any>(null);

  const { user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const packageId = searchParams.get('package');

  const packageData = packageId ? getPackageById(packageId) : null;

  useEffect(() => {
    if (!user) {
      router.push('/login?redirect=/checkout');
      return;
    }

    if (!packageData) {
      router.push('/packages');
      return;
    }

    // Set default server name
    setServerName(`${user.name.split(' ')[0]}'s ${packageData.name} Server`);
  }, [user, packageData, router]);

  const handleCheckout = async () => {
    if (!serverName.trim()) {
      toast.error('Nama server harus diisi');
      setError('Nama server harus diisi');
      return;
    }

    setLoading(true);
    setError('');

    // Show loading toast
    const loadingToast = toast.loading('Membuat server Anda...');

    try {
      const response = await fetch('/api/orders/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          packageId: packageData!.id,
          serverName: serverName.trim(),
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Dismiss loading toast
        toast.dismiss(loadingToast);
        
        // Show success toast
        toast.success('🎉 Server berhasil dibuat!', {
          duration: 5000,
        });

        // Send confirmation email
        try {
          await fetch('/api/email/send', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              to: user.email,
              subject: `Konfirmasi Pembelian Server - ${serverName}`,
              type: 'order_confirmation',
              data: {
                customerName: user.name,
                serverName: serverName,
                packageName: packageData.name,
                serverIp: data.serverIp || 'Akan diberikan setelah setup',
                serverId: data.serverId || 'Generating...',
                price: formatPrice(packageData.price),
                expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('id-ID'),
              },
            }),
          });
          
          toast.success('📧 Email konfirmasi telah dikirim!');
        } catch (emailError) {
          console.error('Email error:', emailError);
          toast.error('Server dibuat tapi email konfirmasi gagal dikirim');
        }

        setSuccess(true);
        setOrderDetails(data);
      } else {
        // Dismiss loading toast
        toast.dismiss(loadingToast);
        
        // Show error toast
        toast.error(data.error || 'Checkout gagal');
        setError(data.error || 'Checkout gagal');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      
      // Dismiss loading toast
      toast.dismiss(loadingToast);
      
      // Show error toast
      toast.error('Terjadi kesalahan jaringan');
      setError('Terjadi kesalahan jaringan');
    } finally {
      setLoading(false);
    }
  };

  if (!user || !packageData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Memuat...</p>
        </div>
      </div>
    );
  }

  if (success && orderDetails) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8 text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              
              <h1 className="text-2xl font-bold text-gray-900 mb-4">
                Server Berhasil Dibuat!
              </h1>
              
              <p className="text-gray-600 mb-8">
                Server Anda sedang dalam proses instalasi dan akan aktif dalam beberapa menit.
              </p>

              <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
                <h3 className="font-semibold text-gray-900 mb-4">Detail Server:</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Nama Server:</span>
                    <span className="font-medium">{orderDetails.server.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">IP Address:</span>
                    <span className="font-medium">{orderDetails.server.ip}:{orderDetails.server.port}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Paket:</span>
                    <span className="font-medium">{packageData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className="text-orange-600 font-medium">Installing</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <Button 
                  className="w-full" 
                  onClick={() => router.push('/dashboard')}
                >
                  Lihat Dashboard
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => router.push('/packages')}
                >
                  Beli Server Lain
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Kembali
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
          <p className="text-gray-600 mt-2">
            Konfirmasi pembelian server Anda
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Form */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Detail Pemesanan</CardTitle>
                <CardDescription>
                  Isi informasi server yang akan dibuat
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                    <div className="flex items-center">
                      <AlertCircle className="h-4 w-4 mr-2" />
                      {error}
                    </div>
                  </div>
                )}

                {/* Server Name */}
                <div>
                  <label htmlFor="serverName" className="block text-sm font-medium text-gray-700 mb-2">
                    Nama Server
                  </label>
                  <input
                    id="serverName"
                    type="text"
                    value={serverName}
                    onChange={(e) => setServerName(e.target.value)}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Masukkan nama server"
                    maxLength={50}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Nama server akan digunakan untuk identifikasi di panel kontrol
                  </p>
                </div>

                {/* User Info */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 mb-2">Informasi Pemesan</h4>
                  <div className="text-sm text-gray-600">
                    <p><strong>Nama:</strong> {user.name}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                  </div>
                </div>

                {/* Payment Method */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Metode Pembayaran</h4>
                  <div className="border border-gray-300 rounded-lg p-4">
                    <div className="flex items-center">
                      <CreditCard className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900">Transfer Bank / E-Wallet</p>
                        <p className="text-sm text-gray-600">
                          Pembayaran akan diproses secara otomatis
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Checkout Button */}
                <Button
                  className="w-full"
                  onClick={handleCheckout}
                  loading={loading}
                  disabled={!serverName.trim()}
                >
                  <CreditCard className="h-4 w-4 mr-2" />
                  Buat Server Sekarang
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Ringkasan Pesanan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Package Details */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Paket {packageData.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {packageData.description}
                  </p>

                  {/* Specifications */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="bg-blue-100 p-1 rounded">
                          <Cpu className="h-4 w-4 text-blue-600" />
                        </div>
                        <span className="text-sm text-gray-600">RAM</span>
                      </div>
                      <span className="font-medium">{formatBytes(packageData.ram * 1024 * 1024)}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="bg-green-100 p-1 rounded">
                          <Cpu className="h-4 w-4 text-green-600" />
                        </div>
                        <span className="text-sm text-gray-600">CPU</span>
                      </div>
                      <span className="font-medium">{packageData.cpu} Core{packageData.cpu > 1 ? 's' : ''}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="bg-purple-100 p-1 rounded">
                          <HardDrive className="h-4 w-4 text-purple-600" />
                        </div>
                        <span className="text-sm text-gray-600">Storage</span>
                      </div>
                      <span className="font-medium">{packageData.storage} GB SSD</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="bg-orange-100 p-1 rounded">
                          <Clock className="h-4 w-4 text-orange-600" />
                        </div>
                        <span className="text-sm text-gray-600">Durasi</span>
                      </div>
                      <span className="font-medium">{formatDuration(packageData.duration)}</span>
                    </div>
                  </div>
                </div>

                {/* Pricing */}
                <div className="border-t border-gray-200 pt-6">
                  <div className="flex items-center justify-between text-lg font-semibold text-gray-900">
                    <span>Total</span>
                    <span>{formatPrice(packageData.price)}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    untuk {formatDuration(packageData.duration)}
                  </p>
                </div>

                {/* Features */}
                <div className="border-t border-gray-200 pt-6">
                  <h4 className="font-medium text-gray-900 mb-3">Yang Anda Dapatkan:</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                      <span>Setup otomatis dalam hitungan detik</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                      <span>Panel kontrol lengkap</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                      <span>Support 24/7</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                      <span>DDoS Protection</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                      <span>Backup otomatis</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;

