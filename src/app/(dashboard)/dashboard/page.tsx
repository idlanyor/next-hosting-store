'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Server, 
  Plus, 
  Activity, 
  Clock, 
  AlertCircle,
  CheckCircle,
  XCircle,
  Settings,
  CreditCard,
  History
} from 'lucide-react';
import Button from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { useAuth } from '@/lib/AuthContext';
import { formatPrice, formatDate } from '@/utils/format';

const DashboardPage = () => {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Memuat dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  // Mock data for demonstration
  const servers = [
    {
      id: '1',
      name: 'Minecraft Server #1',
      status: 'active',
      package: 'Premium',
      ip: '192.168.1.100',
      port: 25565,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
    {
      id: '2',
      name: 'VPS Development',
      status: 'suspended',
      package: 'Basic',
      ip: '192.168.1.101',
      port: 22,
      expiresAt: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
    },
  ];

  const recentOrders = [
    {
      id: '1',
      package: 'Premium',
      amount: 85000,
      status: 'completed',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    },
    {
      id: '2',
      package: 'Basic',
      amount: 45000,
      status: 'completed',
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'suspended':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'expired':
        return <AlertCircle className="h-5 w-5 text-orange-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return 'Aktif';
      case 'suspended':
        return 'Suspended';
      case 'expired':
        return 'Expired';
      default:
        return 'Pending';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-green-700 bg-green-50';
      case 'suspended':
        return 'text-red-700 bg-red-50';
      case 'expired':
        return 'text-orange-700 bg-orange-50';
      default:
        return 'text-gray-700 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Selamat datang kembali, {user.name}! Kelola server dan layanan Anda di sini.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Server className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Server</p>
                  <p className="text-2xl font-bold text-gray-900">{servers.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Activity className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Server Aktif</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {servers.filter(s => s.status === 'active').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <CreditCard className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Pembelian</p>
                  <p className="text-2xl font-bold text-gray-900">{recentOrders.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Akan Expired</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {servers.filter(s => {
                      const daysLeft = Math.ceil((s.expiresAt.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
                      return daysLeft <= 7;
                    }).length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Server List */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Server Saya</h2>
              <Button size="sm" onClick={() => router.push('/packages')}>
                <Plus className="h-4 w-4 mr-2" />
                Beli Server
              </Button>
            </div>

            <div className="space-y-4">
              {servers.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <Server className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      Belum ada server
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Mulai dengan membeli paket server pertama Anda.
                    </p>
                    <Button onClick={() => router.push('/packages')}>
                      <Plus className="h-4 w-4 mr-2" />
                      Beli Server Sekarang
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                servers.map((server) => (
                  <Card key={server.id} hover>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {server.name}
                        </h3>
                        <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(server.status)}`}>
                          {getStatusIcon(server.status)}
                          <span>{getStatusText(server.status)}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Paket</p>
                          <p className="font-medium">{server.package}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">IP Address</p>
                          <p className="font-medium">{server.ip}:{server.port}</p>
                        </div>
                        <div className="col-span-2">
                          <p className="text-gray-600">Expired</p>
                          <p className="font-medium">{formatDate(server.expiresAt)}</p>
                        </div>
                      </div>

                      <div className="mt-4 flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Settings className="h-4 w-4 mr-1" />
                          Kelola
                        </Button>
                        {server.status === 'active' && (
                          <Button size="sm" variant="outline">
                            Restart
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>

          {/* Recent Orders */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Riwayat Pembelian</h2>
              <Button size="sm" variant="ghost" onClick={() => router.push('/orders')}>
                <History className="h-4 w-4 mr-2" />
                Lihat Semua
              </Button>
            </div>

            <div className="space-y-4">
              {recentOrders.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <History className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      Belum ada pembelian
                    </h3>
                    <p className="text-gray-600">
                      Riwayat pembelian Anda akan muncul di sini.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                recentOrders.map((order) => (
                  <Card key={order.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900">
                          Paket {order.package}
                        </h3>
                        <span className="text-green-600 font-medium">
                          {formatPrice(order.amount)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>{formatDate(order.createdAt)}</span>
                        <span className="text-green-600 font-medium">Berhasil</span>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;

