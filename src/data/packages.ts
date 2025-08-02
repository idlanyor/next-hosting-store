import { ServerPackage } from '@/types';

export const serverPackages: ServerPackage[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'Perfect for small Minecraft servers or testing',
    ram: 1024, // 1GB
    cpu: 1,
    storage: 10,
    duration: 30,
    price: 25000,
    featured: false,
  },
  {
    id: 'basic',
    name: 'Basic',
    description: 'Great for small to medium communities',
    ram: 2048, // 2GB
    cpu: 2,
    storage: 20,
    duration: 30,
    price: 45000,
    featured: false,
  },
  {
    id: 'premium',
    name: 'Premium',
    description: 'Ideal for growing communities with plugins',
    ram: 4096, // 4GB
    cpu: 3,
    storage: 40,
    duration: 30,
    price: 85000,
    featured: true,
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'High performance for large communities',
    ram: 8192, // 8GB
    cpu: 4,
    storage: 80,
    duration: 30,
    price: 150000,
    featured: false,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'Maximum performance for massive servers',
    ram: 16384, // 16GB
    cpu: 6,
    storage: 160,
    duration: 30,
    price: 280000,
    featured: false,
  },
];

export const getPackageById = (id: string): ServerPackage | undefined => {
  return serverPackages.find(pkg => pkg.id === id);
};

export const getFeaturedPackages = (): ServerPackage[] => {
  return serverPackages.filter(pkg => pkg.featured);
};

