import { createContext, useContext, useMemo, useState } from "react";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("ilos-demo-user"));
    } catch {
      return null;
    }
  });
  const login = (email, role = "Operations Manager") => {
    const next = {
      name: email
        .split("@")[0]
        .replace(/[._-]/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase()),
      email,
      role,
      company: "Apex Logistics Pvt. Ltd.",
    };
    localStorage.setItem("ilos-demo-user", JSON.stringify(next));
    setUser(next);
    return next;
  };
  const logout = () => {
    localStorage.removeItem("ilos-demo-user");
    setUser(null);
  };
  const value = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
