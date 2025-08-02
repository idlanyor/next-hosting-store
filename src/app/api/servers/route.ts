import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';

// Mock data storage (in production, use a real database)
const userServers: any[] = [];

export async function GET(request: NextRequest) {
  try {
    // Verify authentication
    const token = request.cookies.get('auth-token')?.value;
    if (!token) {
      return NextResponse.json(
        { error: 'Token tidak ditemukan' },
        { status: 401 }
      );
    }

    const user = verifyToken(token);
    if (!user) {
      return NextResponse.json(
        { error: 'Token tidak valid' },
        { status: 401 }
      );
    }

    // Get user's servers (mock data for now)
    const servers = userServers.filter(server => server.userId === user.id);

    return NextResponse.json(
      { servers },
      { status: 200 }
    );

  } catch (error) {
    console.error('Get servers error:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}

// Helper function to add server to user's list (called from checkout)
export function addServerToUser(userId: string, serverData: any) {
  userServers.push({
    ...serverData,
    userId,
    createdAt: new Date(),
  });
}

