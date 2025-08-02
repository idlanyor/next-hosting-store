import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { pterodactylAPI } from '@/lib/pterodactyl';
import { getPackageById } from '@/data/packages';
import { generateServerId, generatePassword } from '@/utils/format';

export async function POST(request: NextRequest) {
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

    const { packageId, serverName } = await request.json();

    // Validation
    if (!packageId || !serverName) {
      return NextResponse.json(
        { error: 'Package ID dan nama server harus diisi' },
        { status: 400 }
      );
    }

    // Get package details
    const packageData = getPackageById(packageId);
    if (!packageData) {
      return NextResponse.json(
        { error: 'Paket tidak ditemukan' },
        { status: 404 }
      );
    }

    try {
      // Check if user exists in Pterodactyl, if not create one
      let pterodactylUser = await pterodactylAPI.getUserByEmail(user.email);
      
      if (!pterodactylUser) {
        // Create user in Pterodactyl
        const password = generatePassword();
        pterodactylUser = await pterodactylAPI.createUser({
          email: user.email,
          username: user.email.split('@')[0] + '_' + Math.random().toString(36).substring(2, 8),
          first_name: user.name.split(' ')[0] || 'User',
          last_name: user.name.split(' ').slice(1).join(' ') || 'HostingStore',
          password: password
        });
      }

      // Get available nodes and allocations
      const nodes = await pterodactylAPI.getNodes();
      if (nodes.length === 0) {
        return NextResponse.json(
          { error: 'Tidak ada node yang tersedia' },
          { status: 500 }
        );
      }

      const nodeId = nodes[0].attributes.id;
      const allocations = await pterodactylAPI.getAllocations(nodeId);
      const availableAllocation = allocations.find(alloc => !alloc.attributes.assigned);
      
      if (!availableAllocation) {
        return NextResponse.json(
          { error: 'Tidak ada alokasi yang tersedia' },
          { status: 500 }
        );
      }

      // Get available eggs (server types)
      const eggs = await pterodactylAPI.getEggs();
      const minecraftEgg = eggs.find(egg => 
        egg.attributes.name.toLowerCase().includes('minecraft') ||
        egg.attributes.name.toLowerCase().includes('vanilla')
      );

      if (!minecraftEgg) {
        return NextResponse.json(
          { error: 'Tidak ada egg Minecraft yang tersedia' },
          { status: 500 }
        );
      }

      // Create server in Pterodactyl
      const serverData = {
        name: serverName,
        user: pterodactylUser.id,
        egg: minecraftEgg.attributes.id,
        docker_image: minecraftEgg.attributes.docker_image,
        startup: minecraftEgg.attributes.startup,
        environment: minecraftEgg.attributes.relationships?.variables?.data?.reduce((env: any, variable: any) => {
          env[variable.attributes.env_variable] = variable.attributes.default_value;
          return env;
        }, {}) || {},
        limits: {
          memory: packageData.ram,
          swap: 0,
          disk: packageData.storage * 1024, // Convert GB to MB
          io: 500,
          cpu: packageData.cpu * 100, // Convert cores to percentage
          threads: null,
          oom_disabled: false
        },
        feature_limits: {
          databases: 2,
          allocations: 1,
          backups: 3
        },
        allocation: {
          default: availableAllocation.attributes.id
        }
      };

      const createdServer = await pterodactylAPI.createServer(serverData);

      // Create order record (in a real app, you'd save this to a database)
      const order = {
        id: generateServerId(),
        userId: user.id,
        packageId: packageData.id,
        serverId: createdServer.id.toString(),
        serverName: serverName,
        status: 'completed',
        amount: packageData.price,
        createdAt: new Date(),
        pterodactylServerId: createdServer.id,
        serverDetails: {
          ip: availableAllocation.attributes.ip,
          port: availableAllocation.attributes.port,
          name: serverName,
          package: packageData.name,
          expiresAt: new Date(Date.now() + packageData.duration * 24 * 60 * 60 * 1000)
        }
      };

      return NextResponse.json(
        {
          message: 'Server berhasil dibuat',
          order: order,
          server: {
            id: createdServer.id,
            name: serverName,
            ip: availableAllocation.attributes.ip,
            port: availableAllocation.attributes.port,
            status: 'installing'
          }
        },
        { status: 201 }
      );

    } catch (pterodactylError: any) {
      console.error('Pterodactyl API Error:', pterodactylError);
      
      // Handle specific Pterodactyl errors
      if (pterodactylError.response?.status === 422) {
        return NextResponse.json(
          { error: 'Data tidak valid untuk membuat server' },
          { status: 400 }
        );
      } else if (pterodactylError.response?.status === 403) {
        return NextResponse.json(
          { error: 'Tidak memiliki izin untuk membuat server' },
          { status: 403 }
        );
      } else {
        return NextResponse.json(
          { error: 'Gagal membuat server di Pterodactyl Panel' },
          { status: 500 }
        );
      }
    }

  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}

