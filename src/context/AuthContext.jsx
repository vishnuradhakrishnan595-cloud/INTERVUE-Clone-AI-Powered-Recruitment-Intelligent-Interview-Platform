import React, { createContext, useContext, useEffect, useState } from 'react';
import { KEYS, getData, setData } from '../utils/storage';
import { initializeDemoData } from '../data/demoData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { initializeDemoData(); const session = getData(KEYS.session, null); setUser(session); setLoading(false); }, []);

  const login = (email, password, remember=true) => {
    const users = getData(KEYS.users, []);
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) return {ok:false, error:'Invalid email or password'};
    if (found.active === false) return {ok:false, error:'This account is inactive'};
    setData(KEYS.session, found); if (!remember) sessionStorage.setItem('intervue_temp_session','true'); setUser(found);
    return {ok:true, user:found};
  };

  const register = (payload) => {
    const users = getData(KEYS.users, []);
    if (users.some(u => u.email.toLowerCase() === payload.email.toLowerCase())) return {ok:false, error:'An account with this email already exists'};
    const newUser = {id:`u${Date.now()}`, name:payload.name, email:payload.email, password:payload.password, role:payload.role,
      company:payload.role === 'Company Admin' ? payload.company : payload.company || '', active:true, avatar:''};
    setData(KEYS.users, [...users, newUser]); setData(KEYS.session, newUser); setUser(newUser);
    return {ok:true, user:newUser};
  };

  const logout = () => { localStorage.removeItem(KEYS.session); sessionStorage.removeItem('intervue_temp_session'); setUser(null); };
  const updateUser = updates => { const users = getData(KEYS.users, []); const updated = {...user, ...updates};
    setData(KEYS.users, users.map(u => u.id === user.id ? updated : u)); setData(KEYS.session, updated); setUser(updated); };
  const changePassword = password => updateUser({password});

  return <AuthContext.Provider value={{user, loading, login, register, logout, updateUser, changePassword}}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
