import { createContext, useContext, useState, useEffect } from 'react';
import { signInWithGoogle, logoutUser } from '../firebase';
import { saveUserSession, getUserSession, clearUserSession } from '../utils/storage';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedSession = getUserSession();
    if (savedSession) {
      setUser(savedSession);
    }
    setLoading(false);
  }, []);

  const login = async () => {
    try {
      const firebaseUser = await signInWithGoogle();
      const userData = {
        name: firebaseUser.displayName,
        email: firebaseUser.email
      };
      setUser(userData);
      saveUserSession(firebaseUser);
      return true;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  };

  const logout = async () => {
    try {
      await logoutUser();
      clearUserSession();
      setUser(null);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);