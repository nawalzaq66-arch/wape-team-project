
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState
} from "react";

import { apiRequest } from "../api";

// Create authentication context
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check whether the user has an active session
  const refreshUser = useCallback(async () => {
    try {
      const data = await apiRequest("/api/auth/me");
      setUser(data.user);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Check login status when the application starts
  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  // Login
  const login = async (email, password) => {
    const data = await apiRequest("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email,
        password
      })
    });

    setUser(data.user);
    return data;
  };

  // Register
  const register = async (name, email, password) => {
    const data = await apiRequest("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({
        name,
        email,
        password
      })
    });

    setUser(data.user);
    return data;
  };

  // Logout
  const logout = async () => {
    await apiRequest("/api/auth/logout", {
      method: "POST"
    });

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        refreshUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to access authentication context
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}
