import { useState, useEffect } from 'react';
import { pi } from '../lib/pi';

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState<string | null>(null);

  const login = async () => {
    const user = await pi.authenticate();
    if (user) {
      setIsAuthenticated(true);
      setUsername(user.username);
    }
  };

  const logout = () => {
    pi.logout();
    setIsAuthenticated(false);
    setUsername(null);
  };

  // Initialize on mount
  useEffect(() => {
    const checkAuth = async () => {
      const user = await pi.authenticate();
      if (user) {
        setIsAuthenticated(true);
        setUsername(user.username);
      }
    };
    checkAuth();
  }, []);

  return { isAuthenticated, username, login, logout };
};
