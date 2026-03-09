import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('skillbloom_user');
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const signup = useCallback(({ name, email, password }) => {
    // Very lightweight client-only signup: store user in localStorage
    const newUser = { id: `u_${Date.now()}`, name, email };
    localStorage.setItem('skillbloom_user', JSON.stringify(newUser));
    // store credentials (insecure, demo only)
    const credentials = JSON.parse(localStorage.getItem('skillbloom_credentials') || '{}');
    credentials[email] = password;
    localStorage.setItem('skillbloom_credentials', JSON.stringify(credentials));
    setUser(newUser);
    return true;
  }, []);

  const signin = useCallback(({ email, password }) => {
    const credentials = JSON.parse(localStorage.getItem('skillbloom_credentials') || '{}');
    if (credentials[email] && credentials[email] === password) {
      // load user profile
      const storedUser = JSON.parse(localStorage.getItem('skillbloom_user'));
      if (storedUser && storedUser.email === email) {
        setUser(storedUser);
        return true;
      }
      // else create a minimal user object
      const userObj = { id: `u_${Date.now()}`, name: email.split('@')[0], email };
      localStorage.setItem('skillbloom_user', JSON.stringify(userObj));
      setUser(userObj);
      return true;
    }
    return false;
  }, []);

  const signout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('skillbloom_user');
  }, []);

  return (
    <AuthContext.Provider value={{ user, signup, signin, signout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
