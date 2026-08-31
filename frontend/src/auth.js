import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);
export const DEMO_ACCOUNTS = {
  student: { identifier: "student.demo", password: "student123", label: "Estudante" },
  professional: { identifier: "professional.demo", password: "professional123", label: "Profissional" },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const login = (role, identifier, password) => {
    const account = DEMO_ACCOUNTS[role];
    if (!account || identifier.trim() !== account.identifier || password !== account.password) return false;
    setUser({ role, label: account.label });
    return true;
  };
  const logout = () => setUser(null);
  const value = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}