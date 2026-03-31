import { createContext, useState } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const storedToken = localStorage.getItem("token");
  const storedUser = localStorage.getItem("user");

  const safeParse = (data) => {
    try {
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  };

  const [token, setToken] = useState(storedToken || null);
  const [user, setUser] = useState(safeParse(storedUser));

  const login = (token, user) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    setToken(token);
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}