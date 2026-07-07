/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { StudentProfile } from '../types';
import { initialStudentProfile } from '../data/mockData';

interface AuthContextProps {
  isAuthenticated: boolean;
  profile: StudentProfile;
  token: string | null;
  login: (token?: string, user?: any) => void; // Support optional params for explicit logins
  logout: () => void;
  updateProfile: (updates: Partial<StudentProfile>) => void;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);
const API_URL = import.meta.env.VITE_API_URL;

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => !!localStorage.getItem('bytepath_token'));
  const [token, setToken] = useState<string | null>(localStorage.getItem('bytepath_token'));
  const [profile, setProfile] = useState<StudentProfile>(initialStudentProfile);

  // FIXED: Enhanced login to dynamically support both straight initialization and runtime manual redirection params
  const login = (explicitToken?: string, explicitUser?: any) => {
    const storedToken = explicitToken || localStorage.getItem('bytepath_token');
    const storedUser = explicitUser ? JSON.stringify(explicitUser) : localStorage.getItem('bytepath_user');
    
    if (explicitToken && explicitUser) {
      localStorage.setItem('bytepath_token', explicitToken);
      localStorage.setItem('bytepath_user', storedUser!);
    }

    if (storedToken && storedUser) {
      setToken(storedToken);
      setIsAuthenticated(true);
      const parsedUser = JSON.parse(storedUser);
      setProfile(prev => ({
        ...prev,
        name: parsedUser.name || prev.name,
        email: parsedUser.email || prev.email,
        points: parsedUser.points ?? prev.points,
        completedQuizzes: parsedUser.completedQuizzes ?? prev.completedQuizzes,
      }));
    }
  };

  const logout = () => {
    localStorage.removeItem('bytepath_token');
    localStorage.removeItem('bytepath_user');
    setToken(null);
    setIsAuthenticated(false);
    // Reset to guest sandbox structure profile
    setProfile(initialStudentProfile);
  };

  const updateProfile = (updates: Partial<StudentProfile>) => {
    setProfile((prev) => {
      const next = { ...prev, ...updates };
      if (isAuthenticated) {
        const storedUser = localStorage.getItem("bytepath_user");
        const parsedUser = storedUser ? JSON.parse(storedUser) : {};
        localStorage.setItem("bytepath_user", JSON.stringify({ ...parsedUser, ...updates }));
      }
      return next;
    });
  };

  // FIXED: Fetch live profile and dynamic database alignment directly on mount state pipeline
  useEffect(() => {
    const bootstrapAuthSession = async () => {
      const storedToken = localStorage.getItem('bytepath_token');
      if (isAuthenticated && storedToken) {
        try {
          // Live fallback check with database server configuration
          const response = await fetch(`${API_URL}/api/ai/chat`, {
            headers: {
              Authorization: `Bearer ${storedToken}`,
            },
          });
          
          if (response.ok) {
            const dbProgress = await response.json();
            const storedUser = localStorage.getItem('bytepath_user');
            const userObj = storedUser ? JSON.parse(storedUser) : {};
            
            // Sync database profile properties
            const mergedUser = {
              ...userObj,
              points: dbProgress.points,
              completedQuizzes: dbProgress.completedQuizIds?.length || 0
            };
            
            localStorage.setItem('bytepath_user', JSON.stringify(mergedUser));
            login(storedToken, mergedUser);
            return;
          }
        } catch (error) {
          console.error("Auth provider mount sync pipeline failure:", error);
        }
        // Fallback to local user state structure if server is down during active mount
        login();
      }
    };

    bootstrapAuthSession();
  }, [isAuthenticated]);

  return (
    <AuthContext.Provider value={{ isAuthenticated, profile, token, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};