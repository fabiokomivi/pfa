import { createContext, useContext, useEffect, useState } from "react";
import { authRepository } from "@/repository/auth.repository";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const raw = localStorage.getItem("scolabf_user");
    if (raw) {
      try { setUser(JSON.parse(raw)); } catch {}
    }
    setInitializing(false);
  }, []);

  const login = async (email, password) => {
    const { data } = await authRepository.login(email, password);
    localStorage.setItem("scolabf_token", data.token);
    localStorage.setItem("scolabf_user", JSON.stringify(data.user));
    setUser(data.user);
    console.log(data)
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem("scolabf_token");
    localStorage.removeItem("scolabf_user");
    setUser(null);
  };

  const hasRole = (roles) => {
    if (!user) return false;
    if (!roles || roles.length === 0) return true;
    return roles.includes(user.role);
  };

  return (
    <AuthContext.Provider value={{ user, initializing, login, logout, hasRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
