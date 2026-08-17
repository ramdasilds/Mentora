import { Navigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function ProtectedRoute({ children, allowedRoles }) {
  const location = useLocation();

  const { user, loading } = useContext(AuthContext);

  const token = localStorage.getItem("access");

  // ==========================================
  // CHECKING AUTH
  // ==========================================

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <h2 className="text-xl font-semibold">
          Checking Authentication...
        </h2>
      </div>
    );
  }

  // ==========================================
  // NOT LOGGED IN
  // ==========================================

  if (!token || !user) {
    return (
      <Navigate
        to="/login"
        state={{
          from: location,
          fromBooking: true,
          mentorId: location.pathname.split("/").pop(),
        }}
        replace
      />
    );
  }

  // ==========================================
  // ROLE CHECK
  // ==========================================

  if (
    allowedRoles &&
    !allowedRoles.includes(user.role)
  ) {
    // ADMIN
    if (user.role === "admin") {
      return (
        <Navigate
          to="/admin-dashboard"
          replace
        />
      );
    }

    // MENTOR
    if (user.role === "mentor") {
      return (
        <Navigate
          to="/mentor-dashboard"
          replace
        />
      );
    }

    // STUDENT
    if (user.role === "student") {
      return (
        <Navigate
          to="/student-dashboard"
          replace
        />
      );
    }

    // UNKNOWN ROLE
    return (
      <Navigate
        to="/"
        replace
      />
    );
  }

  // ==========================================
  // ACCESS GRANTED
  // ==========================================

  return children;
}

export default ProtectedRoute;