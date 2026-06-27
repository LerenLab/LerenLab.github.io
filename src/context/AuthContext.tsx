import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string) => {
    // Mock login
    if (email.includes('admin')) {
      setUser({ id: '0', name: 'Admin User', role: 'admin', email });
    } else if (email.includes('mentor')) {
      setUser({ id: '99', name: 'Mentor User', role: 'mentor', email });
    } else {
      setUser({ id: '1', name: 'Alice Smith', role: 'student', email, bio: 'Computer Science major interested in AI.' });
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
