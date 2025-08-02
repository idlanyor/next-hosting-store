import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { User } from '@/types';

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
}

// Simple in-memory user storage (in production, use a real database)
const users: User[] = [];

export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

export const comparePassword = async (password: string, hashedPassword: string): Promise<boolean> => {
  return bcrypt.compare(password, hashedPassword);
};

export const generateToken = (user: AuthUser): string => {
  return jwt.sign(
    { 
      id: user.id, 
      email: user.email, 
      name: user.name 
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
};

export const verifyToken = (token: string): AuthUser | null => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as AuthUser;
    return decoded;
  } catch (error) {
    return null;
  }
};

export const createUser = async (email: string, password: string, name: string): Promise<User> => {
  const hashedPassword = await hashPassword(password);
  const user: User = {
    id: Math.random().toString(36).substring(2, 15),
    email,
    name,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  // Store user with hashed password (in memory for demo)
  const userWithPassword = { ...user, password: hashedPassword };
  users.push(userWithPassword as any);

  return user;
};

export const findUserByEmail = (email: string): (User & { password: string }) | null => {
  return users.find(user => (user as any).email === email) as any || null;
};

export const findUserById = (id: string): User | null => {
  const user = users.find(user => user.id === id);
  if (user) {
    const { password, ...userWithoutPassword } = user as any;
    return userWithoutPassword;
  }
  return null;
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): { valid: boolean; message?: string } => {
  if (password.length < 6) {
    return { valid: false, message: 'Password harus minimal 6 karakter' };
  }
  if (!/(?=.*[a-z])/.test(password)) {
    return { valid: false, message: 'Password harus mengandung huruf kecil' };
  }
  if (!/(?=.*[A-Z])/.test(password)) {
    return { valid: false, message: 'Password harus mengandung huruf besar' };
  }
  if (!/(?=.*\d)/.test(password)) {
    return { valid: false, message: 'Password harus mengandung angka' };
  }
  return { valid: true };
};

