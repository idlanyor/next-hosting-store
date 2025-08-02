export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ServerPackage {
  id: string;
  name: string;
  description: string;
  ram: number; // in MB
  cpu: number; // in cores
  storage: number; // in GB
  duration: number; // in days
  price: number; // in IDR
  featured?: boolean;
}

export interface Server {
  id: string;
  userId: string;
  packageId: string;
  pterodactylServerId: string;
  name: string;
  status: 'active' | 'suspended' | 'expired' | 'pending';
  createdAt: Date;
  expiresAt: Date;
  ip?: string;
  port?: number;
  username?: string;
  password?: string;
}

export interface Order {
  id: string;
  userId: string;
  packageId: string;
  serverId?: string;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  amount: number;
  createdAt: Date;
  completedAt?: Date;
}

export interface PterodactylUser {
  id: number;
  external_id: string;
  uuid: string;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  language: string;
  root_admin: boolean;
  '2fa': boolean;
  created_at: string;
  updated_at: string;
}

export interface PterodactylServer {
  id: number;
  external_id: string;
  uuid: string;
  identifier: string;
  name: string;
  description: string;
  status: string;
  suspended: boolean;
  limits: {
    memory: number;
    swap: number;
    disk: number;
    io: number;
    cpu: number;
    threads: string;
    oom_disabled: boolean;
  };
  feature_limits: {
    databases: number;
    allocations: number;
    backups: number;
  };
  user: number;
  node: number;
  allocation: number;
  nest: number;
  egg: number;
  container: {
    startup_command: string;
    image: string;
    installed: boolean;
    environment: Record<string, any>;
  };
  created_at: string;
  updated_at: string;
}

export interface CreateServerRequest {
  name: string;
  user: number;
  egg: number;
  docker_image: string;
  startup: string;
  environment: Record<string, any>;
  limits: {
    memory: number;
    swap: number;
    disk: number;
    io: number;
    cpu: number;
    threads: string;
    oom_disabled: boolean;
  };
  feature_limits: {
    databases: number;
    allocations: number;
    backups: number;
  };
  allocation: {
    default: number;
  };
}

