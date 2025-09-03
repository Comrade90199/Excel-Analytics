import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    const userData = localStorage.getItem('user_data');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Simulate authentication
    const userData = {
      id: Date.now(),
      email: email,
      name: email.split('@')[0],
      role: email === 'admin@excel.com' ? 'admin' : 'user'
    };
    
    const token = btoa(JSON.stringify({ ...userData, exp: Date.now() + 24 * 60 * 60 * 1000 }));
    
    localStorage.setItem('auth_token', token);
    localStorage.setItem('user_data', JSON.stringify(userData));
    setUser(userData);
    
    return Promise.resolve(userData);
  };

  const register = (name, email, password) => {
    // Check if user already exists
    const existingUsers = JSON.parse(localStorage.getItem('system_users') || '[]');
    const userExists = existingUsers.some(u => u.email === email);
    
    if (userExists) {
      return Promise.reject(new Error('User with this email already exists'));
    }

    // Create new user
    const userData = {
      id: Date.now(),
      email: email,
      name: name,
      role: 'user' // New registrations are always regular users
    };

    // Add to system users
    const newUser = {
      ...userData,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    };
    
    existingUsers.push(newUser);
    localStorage.setItem('system_users', JSON.stringify(existingUsers));
    
    // Log them in
    const token = btoa(JSON.stringify({ ...userData, exp: Date.now() + 24 * 60 * 60 * 1000 }));
    
    localStorage.setItem('auth_token', token);
    localStorage.setItem('user_data', JSON.stringify(userData));
    setUser(userData);
    
    return Promise.resolve(userData);
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    setUser(null);
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};