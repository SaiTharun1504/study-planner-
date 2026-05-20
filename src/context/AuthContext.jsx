import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAuthKey, getUsersKey, loadFromStorage, saveToStorage } from '../utils/storage.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [auth, setAuth] = useState(() => loadFromStorage(getAuthKey(), null));
  const [users, setUsers] = useState(() => loadFromStorage(getUsersKey(), []));

  useEffect(() => {
    saveToStorage(getAuthKey(), auth);
  }, [auth]);

  useEffect(() => {
    saveToStorage(getUsersKey(), users);
  }, [users]);

  const registerUser = (userData) => {
    const existing = users.find((user) => user.email === userData.email);
    if (existing) {
      return { success: false, message: 'Email already registered' };
    }
    const user = { ...userData, registered: new Date().toLocaleDateString() };
    setUsers([...users, user]);
    setAuth({ email: user.email, token: `${Date.now()}-${Math.random()}` });
    navigate('/dashboard');
    return { success: true };
  };

  const loginUser = ({ email, password }) => {
    const account = users.find((user) => user.email === email && user.password === password);
    if (!account) {
      return { success: false, message: 'Invalid email or password' };
    }
    setAuth({ email, token: `${Date.now()}-${Math.random()}` });
    navigate('/dashboard');
    return { success: true };
  };

  const logout = () => {
    setAuth(null);
    navigate('/login');
  };

  const value = useMemo(() => ({ auth, users, registerUser, loginUser, logout }), [auth, users]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
