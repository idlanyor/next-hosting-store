import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { pterodactylAPI } from '@/lib/pterodactyl';

export async function POST(
  request: NextRequest,
  { params }: { params: { serverId: string } }
) {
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

    const { action } = await request.json();
    const { serverId } = params;

    // Validate action
    if (!['start', 'stop', 'restart'].includes(action)) {
      return NextResponse.json(
        { error: 'Action tidak valid' },
        { status: 400 }
      );
    }

    try {
      // In a real implementation, you would:
      // 1. Verify that the user owns this server
      // 2. Get the user's Pterodactyl API key or use client API
      // 3. Perform the power action

      // For now, we'll simulate the action
      const userApiKey = process.env.PTERODACTYL_CLIENT_API_KEY;
      
      switch (action) {
        case 'start':
          await pterodactylAPI.startServer(serverId, userApiKey!);
          break;
        case 'stop':
          await pterodactylAPI.stopServer(serverId, userApiKey!);
          break;
        case 'restart':
          await pterodactylAPI.restartServer(serverId, userApiKey!);
          break;
      }

      return NextResponse.json(
        { message: `Server ${action} berhasil` },
        { status: 200 }
      );

    } catch (pterodactylError: any) {
      console.error('Pterodactyl power action error:', pterodactylError);
      
      if (pterodactylError.response?.status === 404) {
        return NextResponse.json(
          { error: 'Server tidak ditemukan' },
          { status: 404 }
        );
      } else if (pterodactylError.response?.status === 403) {
        return NextResponse.json(
          { error: 'Tidak memiliki izin untuk mengontrol server ini' },
          { status: 403 }
        );
      } else {
        return NextResponse.json(
          { error: 'Gagal melakukan aksi pada server' },
          { status: 500 }
        );
      }
    }

  } catch (error) {
    console.error('Server power action error:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}

