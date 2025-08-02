import axios, { AxiosInstance } from 'axios';
import { PterodactylUser, PterodactylServer, CreateServerRequest } from '@/types';

class PterodactylAPI {
  private adminClient: AxiosInstance;
  private clientClient: AxiosInstance;

  constructor() {
    const baseURL = process.env.PTERODACTYL_URL;
    
    this.adminClient = axios.create({
      baseURL: `${baseURL}/api/application`,
      headers: {
        'Authorization': `Bearer ${process.env.PTERODACTYL_API_KEY}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    this.clientClient = axios.create({
      baseURL: `${baseURL}/api/client`,
      headers: {
        'Authorization': `Bearer ${process.env.PTERODACTYL_CLIENT_API_KEY}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });
  }

  // Admin API Methods
  async createUser(userData: {
    email: string;
    username: string;
    first_name: string;
    last_name: string;
    password: string;
  }): Promise<PterodactylUser> {
    try {
      const response = await this.adminClient.post('/users', userData);
      return response.data.attributes;
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }

  async getUser(userId: number): Promise<PterodactylUser> {
    try {
      const response = await this.adminClient.get(`/users/${userId}`);
      return response.data.attributes;
    } catch (error) {
      console.error('Error getting user:', error);
      throw error;
    }
  }

  async getUserByEmail(email: string): Promise<PterodactylUser | null> {
    try {
      const response = await this.adminClient.get(`/users?filter[email]=${email}`);
      const users = response.data.data;
      return users.length > 0 ? users[0].attributes : null;
    } catch (error) {
      console.error('Error getting user by email:', error);
      return null;
    }
  }

  async createServer(serverData: CreateServerRequest): Promise<PterodactylServer> {
    try {
      const response = await this.adminClient.post('/servers', serverData);
      return response.data.attributes;
    } catch (error) {
      console.error('Error creating server:', error);
      throw error;
    }
  }

  async getServer(serverId: number): Promise<PterodactylServer> {
    try {
      const response = await this.adminClient.get(`/servers/${serverId}`);
      return response.data.attributes;
    } catch (error) {
      console.error('Error getting server:', error);
      throw error;
    }
  }

  async suspendServer(serverId: number): Promise<void> {
    try {
      await this.adminClient.post(`/servers/${serverId}/suspend`);
    } catch (error) {
      console.error('Error suspending server:', error);
      throw error;
    }
  }

  async unsuspendServer(serverId: number): Promise<void> {
    try {
      await this.adminClient.post(`/servers/${serverId}/unsuspend`);
    } catch (error) {
      console.error('Error unsuspending server:', error);
      throw error;
    }
  }

  async deleteServer(serverId: number): Promise<void> {
    try {
      await this.adminClient.delete(`/servers/${serverId}`);
    } catch (error) {
      console.error('Error deleting server:', error);
      throw error;
    }
  }

  // Get available nodes
  async getNodes(): Promise<any[]> {
    try {
      const response = await this.adminClient.get('/nodes');
      return response.data.data;
    } catch (error) {
      console.error('Error getting nodes:', error);
      throw error;
    }
  }

  // Get available allocations for a node
  async getAllocations(nodeId: number): Promise<any[]> {
    try {
      const response = await this.adminClient.get(`/nodes/${nodeId}/allocations`);
      return response.data.data;
    } catch (error) {
      console.error('Error getting allocations:', error);
      throw error;
    }
  }

  // Get available eggs
  async getEggs(): Promise<any[]> {
    try {
      const response = await this.adminClient.get('/nests/1/eggs'); // Assuming nest ID 1 for Minecraft
      return response.data.data;
    } catch (error) {
      console.error('Error getting eggs:', error);
      throw error;
    }
  }

  // Client API Methods
  async getClientServers(userApiKey: string): Promise<PterodactylServer[]> {
    try {
      const clientInstance = axios.create({
        baseURL: `${process.env.PTERODACTYL_URL}/api/client`,
        headers: {
          'Authorization': `Bearer ${userApiKey}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      });

      const response = await clientInstance.get('/');
      return response.data.data.map((server: any) => server.attributes);
    } catch (error) {
      console.error('Error getting client servers:', error);
      throw error;
    }
  }

  async getServerDetails(serverId: string, userApiKey: string): Promise<any> {
    try {
      const clientInstance = axios.create({
        baseURL: `${process.env.PTERODACTYL_URL}/api/client`,
        headers: {
          'Authorization': `Bearer ${userApiKey}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      });

      const response = await clientInstance.get(`/servers/${serverId}`);
      return response.data.attributes;
    } catch (error) {
      console.error('Error getting server details:', error);
      throw error;
    }
  }

  async startServer(serverId: string, userApiKey: string): Promise<void> {
    try {
      const clientInstance = axios.create({
        baseURL: `${process.env.PTERODACTYL_URL}/api/client`,
        headers: {
          'Authorization': `Bearer ${userApiKey}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      });

      await clientInstance.post(`/servers/${serverId}/power`, { signal: 'start' });
    } catch (error) {
      console.error('Error starting server:', error);
      throw error;
    }
  }

  async stopServer(serverId: string, userApiKey: string): Promise<void> {
    try {
      const clientInstance = axios.create({
        baseURL: `${process.env.PTERODACTYL_URL}/api/client`,
        headers: {
          'Authorization': `Bearer ${userApiKey}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      });

      await clientInstance.post(`/servers/${serverId}/power`, { signal: 'stop' });
    } catch (error) {
      console.error('Error stopping server:', error);
      throw error;
    }
  }

  async restartServer(serverId: string, userApiKey: string): Promise<void> {
    try {
      const clientInstance = axios.create({
        baseURL: `${process.env.PTERODACTYL_URL}/api/client`,
        headers: {
          'Authorization': `Bearer ${userApiKey}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      });

      await clientInstance.post(`/servers/${serverId}/power`, { signal: 'restart' });
    } catch (error) {
      console.error('Error restarting server:', error);
      throw error;
    }
  }
}

export const pterodactylAPI = new PterodactylAPI();

