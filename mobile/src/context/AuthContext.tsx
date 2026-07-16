import React, { createContext, useState, useEffect, ReactNode } from 'react';
import * as SQLite from 'expo-sqlite';

interface User {
  email: string;
  id?: string;
  [key: string]: any;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (token: string, user: User) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);

// Initialize database
const db = SQLite.openDatabaseSync('urbanico.db');

// Create table
try {
  db.execSync('CREATE TABLE IF NOT EXISTS auth (key TEXT PRIMARY KEY, value TEXT);');
} catch (error) {
  console.log('⚠️ Table already exists or DB init error:', error);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Load from DB on app start
  useEffect(() => {
    try {
      console.log('🔍 Loading auth from DB...');
      const result = db.getAllSync('SELECT key, value FROM auth');
      
      if (result.length > 0) {
        result.forEach((row: any) => {
          if (row.key === 'token') {
            setToken(row.value);
            console.log('✅ Token loaded');
          }
          if (row.key === 'user') {
            try {
              setUser(JSON.parse(row.value));
              console.log('✅ User loaded');
            } catch (e) {
              console.error('⚠️ Failed to parse user:', e);
            }
          }
        });
      } else {
        console.log('📭 No auth data in DB');
      }
    } catch (error) {
      console.error('❌ DB load error:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (tokenVal: string, userData: User): Promise<void> => {
    try {
      console.log('💾 Saving login to DB...');
      
      // Clear old data
      db.execSync('DELETE FROM auth');
      
      // Insert new data
      db.runSync('INSERT INTO auth (key, value) VALUES (?, ?)', ['token', tokenVal]);
      db.runSync('INSERT INTO auth (key, value) VALUES (?, ?)', ['user', JSON.stringify(userData)]);
      
      // Update state
      setToken(tokenVal);
      setUser(userData);
      
      console.log('✅ Login saved - user:', userData.email);
    } catch (error) {
      console.error('❌ Login storage error:', error);
      throw error;
    }
  };

  const logout = async (): Promise<void> => {
    try {
      console.log('🚪 Clearing DB...');
      db.execSync('DELETE FROM auth');
      
      setToken(null);
      setUser(null);
      
      console.log('✅ Logout - DB cleared');
    } catch (error) {
      console.error('❌ Logout error:', error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}