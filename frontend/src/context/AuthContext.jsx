import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {

  // =========================
  // STATE - USER DATA
  // =========================
  
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // =========================
  // INITIALIZE - Check localStorage on load
  // =========================

  useEffect(() => {
    const accessToken = localStorage.getItem("access");
    const userData = localStorage.getItem("userData");

    if (accessToken && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setIsAuthenticated(true);
      } catch (error) {
        console.error("Error parsing user data:", error);
        localStorage.removeItem("userData");
      }
    }
    setLoading(false);
  }, []);

  // =========================
  // LOGIN - Updated
  // =========================

  const login = (access, refresh, userData) => {
    
    // Save tokens
    localStorage.setItem("access", access);
    localStorage.setItem("refresh", refresh);

    // 🔥 IMPORTANT: Save complete user data with registration status
    const userWithStatus = {
      ...userData,
      isRegistered: userData?.isRegistered || false,  // Default false
      token: access
    };

    localStorage.setItem("userData", JSON.stringify(userWithStatus));

    setUser(userWithStatus);
    setIsAuthenticated(true);

    return { success: true, user: userWithStatus };
  };

  // =========================
  // LOGOUT - Updated
  // =========================

  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("userData");

    setUser(null);
    setIsAuthenticated(false);

    // Login page par bhejo
    window.location.href = "/login";
  };

  // =========================
  // UPDATE USER - For registration status
  // =========================

  const updateUser = (updatedData) => {
    const currentUser = { ...user, ...updatedData };
    localStorage.setItem("userData", JSON.stringify(currentUser));
    setUser(currentUser);
    return currentUser;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}