import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';

// Mock database untuk riwayat pembelian
const orders = [
  {
    id: 'order-001',
    userId: 'user-1',
    packageId: 'premium',
    packageName: 'Premium',
    serverName: 'Minecraft Server #1',
    price: 85000,
    status: 'active',
    createdAt: '2024-07-10T10:00:00Z',
    expiresAt: '2024-08-10T10:00:00Z',
    serverId: 'server-001',
    serverIp: '192.168.1.100:25565'
  },
  {
    id: 'order-002',
    userId: 'user-1',
    packageId: 'basic',
    packageName: 'Basic',
    serverName: 'VPS Development',
    price: 45000,
    status: 'suspended',
    createdAt: '2024-07-07T15:30:00Z',
    expiresAt: '2024-08-07T15:30:00Z',
    serverId: 'server-002',
    serverIp: '192.168.1.101:22'
  }
];

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value;
    
    if (!token) {
      return NextResponse.json(
        { error: 'Token tidak ditemukan' },
        { status: 401 }
      );
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json(
        { error: 'Token tidak valid' },
        { status: 401 }
      );
    }

    // Filter orders berdasarkan userId
    const userOrders = orders.filter(order => order.userId === decoded.userId);

    return NextResponse.json({
      success: true,
      orders: userOrders
    });

  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json(
      { error: 'Gagal mengambil riwayat pembelian' },
      { status: 500 }
    );
  }
}

