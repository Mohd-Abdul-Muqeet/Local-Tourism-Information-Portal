import { createContext, useContext, useState } from 'react';
const Ctx = createContext();
export const useAuth = () => useContext(Ctx);
export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const signIn = t => { localStorage.setItem('token', t); setToken(t); };
  const signOut = () => { localStorage.removeItem('token'); setToken(null); };
  return <Ctx.Provider value={{ token, signIn, signOut }}>{children}</Ctx.Provider>;
}
