import { Navigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function AdminRoute({ children }) {
  const location = useLocation();

  const {
    user,
    isAuthenticated,
    loading,
  } = useContext(AuthContext);

  // ==========================================
  // AUTH LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white shadow-lg rounded-xl p-8 text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto mb-4"></div>

          <h2 className="text-lg font-semibold text-gray-700">
            Checking Admin Access...
          </h2>
        </div>
      </div>
    );
  }

  // ==========================================
  // GET CURRENT AUTH DATA
  // ==========================================

  const token = localStorage.getItem("access");
  const savedUser = localStorage.getItem("userData");

  let currentUser = user;

  // Context user nahi mila to localStorage se check
  if (!currentUser && savedUser) {
    try {
      currentUser = JSON.parse(savedUser);
    } catch (error) {
      console.error("Invalid userData:", error);

      localStorage.removeItem("userData");
      currentUser = null;
    }
  }

  // ==========================================
  // NOT LOGGED IN
  // ==========================================

  if (!token || !isAuthenticated || !currentUser) {
    return (
      <Navigate
        to="/login"
        state={{
          from: location,
        }}
        replace
      />
    );
  }

  // ==========================================
  // ADMIN CHECK
  // ==========================================

  if (currentUser.role !== "admin") {
    return (
      <Navigate
        to="/student-dashboard"
        replace
      />
    );
  }

  // ==========================================
  // ADMIN ACCESS GRANTED
  // ==========================================

  return children;
}

export default AdminRoute;