import { useState } from "react";
import { AuthContext } from "./AuthContextValue";

const STORAGE_KEY = "gh_user";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const local = localStorage.getItem(STORAGE_KEY);
      const session = sessionStorage.getItem(STORAGE_KEY);
      const raw = local || session;
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  // login accepts an optional options object: { persist: 'session'|'local' }
  const login = (userData, options = {}) => {
    const finalUser = userData && typeof userData === "object" ? userData : { name: "Student User" };
    setUser(finalUser);

    const persist = options.persist === "local" ? "local" : "session";
    try {
      if (persist === "local") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(finalUser));
        sessionStorage.removeItem(STORAGE_KEY);
      } else {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(finalUser));
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  // Merge updates into the existing user object (safe when user is null)
  const updateUser = (patch) => {
    setUser((prev) => {
      const next = { ...(prev || {}), ...(patch || {}) };
      try {
        // prefer whatever storage currently holds user, fall back to session
        if (localStorage.getItem(STORAGE_KEY)) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } else {
          sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        }
      } catch {
        // ignore
      }
      return next;
    });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}
