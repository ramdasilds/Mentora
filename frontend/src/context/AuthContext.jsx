import {
  createContext,
  useState,
  useEffect,
  useContext,
} from "react";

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
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");

        setUser(null);
        setIsAuthenticated(false);
      }
    }

    setLoading(false);
  }, []);

  // =========================
  // LOGIN
  // =========================

  const login = (access, refresh, userData) => {

    // Save tokens
    localStorage.setItem("access", access);
    localStorage.setItem("refresh", refresh);

    // Save complete user data
    const userWithStatus = {
      ...userData,
      isRegistered: userData?.isRegistered || false,
      token: access,
    };

    localStorage.setItem(
      "userData",
      JSON.stringify(userWithStatus)
    );

    setUser(userWithStatus);
    setIsAuthenticated(true);

    return {
      success: true,
      user: userWithStatus,
    };
  };

  // =========================
  // LOGOUT
  // =========================

  const logout = () => {

    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("userData");

    setUser(null);
    setIsAuthenticated(false);

    window.location.href = "/login";
  };

  // =========================
  // UPDATE USER
  // =========================

  const updateUser = (updatedData) => {

    const currentUser = {
      ...user,
      ...updatedData,
    };

    localStorage.setItem(
      "userData",
      JSON.stringify(currentUser)
    );

    setUser(currentUser);

    return currentUser;
  };

  // =========================
  // AUTH CONTEXT VALUE
  // =========================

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


// =====================================================
// useAuth HOOK
// =====================================================

export function useAuth() {

  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside an AuthProvider"
    );
  }

  return context;
}