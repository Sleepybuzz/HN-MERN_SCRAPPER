import { createContext, useContext, useState, useCallback } from "react";
import api from "../api/axiosInstance";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("hn_user");
    return saved ? JSON.parse(saved) : null;
  });

  const [token, setToken] = useState(() => localStorage.getItem("hn_token") || null);

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("hn_token", data.token);
    localStorage.setItem("hn_user", JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
    return data;
  };

  const register = async (username, email, password) => {
    const { data } = await api.post("/auth/register", { username, email, password });
    localStorage.setItem("hn_token", data.token);
    localStorage.setItem("hn_user", JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
    return data;
  };

  const logout = () => {
    localStorage.removeItem("hn_token");
    localStorage.removeItem("hn_user");
    setToken(null);
    setUser(null);
  };

  const updateBookmarks = useCallback((bookmarks) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, bookmarks };
      localStorage.setItem("hn_user", JSON.stringify(updated));
      return updated;
    });
  }, []);

  const isBookmarked = useCallback(
    (storyId) => user?.bookmarks?.some((id) => id === storyId || id?._id === storyId) ?? false,
    [user]
  );

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, updateBookmarks, isBookmarked, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
