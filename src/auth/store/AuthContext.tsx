// auth/store/AuthContext.tsx
import { createContext, useContext, useState, type ReactNode } from 'react';

type AuthState = {
  username: string;
  token: string;
};

type AuthContextType = {
  authState: AuthState | undefined;
  setAuthentication: (username: string, token: string) => boolean;
  getAuthentication: () => { username?: string | null; token?: string | null };
  isAuthenticated: () => boolean;
  logout: () => void;
  saveToken: (token: string) => void;
  getToken: () => string | null;
  getUsername: () => string | null;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [authState, setAuthState] = useState<AuthState>();

  const setAuthentication = (username: string, token: string): boolean => {
    setAuthState({ username, token });
    saveToken(token);
    saveUsername(username);
    return true;
  };

  const getAuthentication = () => ({
    username: authState?.username,
    token: authState?.token,
  });

  const isAuthenticated = () => {
    return getToken() ? true : false;
  }

  const logout = () => {
    setAuthentication('', '');
    localStorage.removeItem('username');
    localStorage.removeItem('token');
  };

  const saveToken = (token: string) => {
      localStorage.setItem('token', token);
      return;
  }

  const getToken = (): string | null => {
    return localStorage.getItem('token');
  } 

  const saveUsername = (username: string) => {
    localStorage.setItem('username', username);
    return;
  }

  const getUsername = () => {
    return localStorage.getItem('username');
  }

  return (
    <AuthContext.Provider value={{ authState, setAuthentication, getAuthentication, isAuthenticated, logout, saveToken, getToken, getUsername }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};