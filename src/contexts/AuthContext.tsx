import React, { createContext, useContext, useState } from 'react';
import { User } from '../lib/types';
import { authAPI } from '../lib/api';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  signup: (name: string, email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const login = async (email: string, password: string): Promise<{ success: boolean; message?: string }> => {
    try {
      const response = await authAPI.login({ email, password });
      if (response.success && response.token && response.user) {
        // Store token
        localStorage.setItem('token', response.token);
        
        // Transform backend user to frontend User type
        const userObj: User = {
          id: response.user.id,
          name: response.user.name,
          email: response.user.email,
          avatar: response.user.avatar,
        };
        
        setUser(userObj);
        localStorage.setItem('user', JSON.stringify(userObj));
        return { success: true };
      }
      return { success: false, message: 'Login failed. Please try again.' };
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Login failed';
      console.error('Login error:', errorMessage);
      return { success: false, message: errorMessage };
    }
  };

  const signup = async (name: string, email: string, password: string): Promise<{ success: boolean; message?: string }> => {
    try {
      const response = await authAPI.register({ name, email, password });
      if (response.success && response.token && response.user) {
        // Store token
        localStorage.setItem('token', response.token);
        
        // Transform backend user to frontend User type
        const userObj: User = {
          id: response.user.id,
          name: response.user.name,
          email: response.user.email,
          avatar: response.user.avatar,
        };
        
        setUser(userObj);
        localStorage.setItem('user', JSON.stringify(userObj));
        return { success: true };
      }
      return { success: false, message: 'Signup failed. Please try again.' };
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Signup failed';
      console.error('Signup error:', errorMessage);
      return { success: false, message: errorMessage };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  // Load user from localStorage on mount
  React.useEffect(() => {
    const loadUser = async () => {
      const savedUser = localStorage.getItem('user');
      const token = localStorage.getItem('token');
      
      if (savedUser && token) {
        try {
          // Verify token is still valid by fetching current user
          const response = await authAPI.getMe();
          if (response.success && response.user) {
            const userObj: User = {
              id: response.user.id,
              name: response.user.name,
              email: response.user.email,
              avatar: response.user.avatar,
            };
            setUser(userObj);
            localStorage.setItem('user', JSON.stringify(userObj));
          }
        } catch (error) {
          // Token invalid, clear storage
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
      }
      setIsLoading(false);
    };
    
    loadUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
