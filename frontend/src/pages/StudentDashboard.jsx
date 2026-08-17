import { useEffect, useState } from "react";
import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

import api from "../api/axios";
import DashboardCard from "../components/DashboardCard";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

function StudentDashboard() {
  const [user, setUser] = useState(null);
  const [progress, setProgress] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    loadProfile();
    loadProgress();
  }, []);

  // ==========================================
  // STUDENT PROFILE
  // ==========================================

  const loadProfile = async () => {
    try {
      const res = await api.get("accounts/profile/");
      setUser(res.data);
    } catch (err) {
      console.log("Profile Error:", err);
    }
  };

  // ==========================================
  // STUDENT PROGRESS
  // ==========================================

  const loadProgress = async () => {
    try {
      const res = await api.get("progress/my-progress/");

      console.log("Progress Data:", res.data);

      setProgress(res.data);
    } catch (err) {
      console.log("Progress Error:", err);
    }
  };

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmLogout) {
      return;
    }

    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("user");
    localStorage.removeItem("userData");

    navigate("/login", { replace: true });
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (!user || !progress) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto mb-4"></div>

          <h2 className="text-base sm:text-xl font-semibold text-gray-700">
            Loading...
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* ==========================================
          SIDEBAR
      ========================================== */}

      <Sidebar />

      {/* ==========================================
          MAIN CONTENT
      ========================================== */}

      <div className="flex-1 min-w-0 md:ml-64">

        {/* ==========================================
            TOPBAR
        ========================================== */}

        <Topbar user={user} />

        {/* ==========================================
            CONTENT
        ========================================== */}

        <main className="p-4 pt-20 sm:p-5 sm:pt-20 md:p-8">

          {/* ==========================================
              PAGE HEADER + LOGOUT
          ========================================== */}

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8">

            {/* TITLE */}

            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                Student Dashboard
              </h1>

              <p className="text-gray-500 mt-1 text-sm sm:text-base">
                Track your mentorship and learning progress.
              </p>
            </div>

            {/* LOGOUT */}

            <button
              onClick={handleLogout}
              className="
                w-full
                sm:w-auto
                flex
                items-center
                justify-center
                gap-2
                bg-red-600
                hover:bg-red-700
                text-white
                px-5
                py-3
                rounded-xl
                font-semibold
                shadow-md
                hover:shadow-lg
                transition
                duration-200
              "
            >
              <LogOut size={19} />
              Logout
            </button>

          </div>

          {/* ==========================================
              STUDENT INFORMATION
          ========================================== */}

          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-6 sm:mb-8">

            <h2 className="text-xl sm:text-2xl font-bold mb-5 sm:mb-6">
              Student Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {/* Name */}

              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-500">
                  Name
                </p>

                <p className="font-semibold text-gray-800 mt-1 break-words">
                  {user.first_name} {user.last_name}
                </p>
              </div>

              {/* Username */}

              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-500">
                  Username
                </p>

                <p className="font-semibold text-gray-800 mt-1 break-words">
                  {user.username}
                </p>
              </div>

              {/* Email */}

              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-500">
                  Email
                </p>

                <p className="font-semibold text-gray-800 mt-1 break-all">
                  {user.email}
                </p>
              </div>

              {/* Phone */}

              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-500">
                  Phone
                </p>

                <p className="font-semibold text-gray-800 mt-1 break-words">
                  {user.phone || "N/A"}
                </p>
              </div>

              {/* Role */}

              <div className="bg-gray-50 rounded-lg p-4 sm:col-span-2">
                <p className="text-sm text-gray-500">
                  Role
                </p>

                <p className="font-semibold text-gray-800 mt-1 capitalize">
                  {user.role}
                </p>
              </div>

            </div>

          </div>

          {/* ==========================================
              PROGRESS CARDS
          ========================================== */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">

            <DashboardCard
              title="Mentor Sessions"
              value={progress.total_sessions}
            />

            <DashboardCard
              title="Completed Tasks"
              value={progress.completed_sessions}
            />

            <DashboardCard
              title="Progress"
              value={`${progress.learning_progress}%`}
            />

          </div>

          {/* ==========================================
              DETAILED PROGRESS
          ========================================== */}

          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mt-6 sm:mt-8">

            <h2 className="text-xl sm:text-2xl font-bold mb-5 sm:mb-6">
              📊 Learning Progress
            </h2>

            {/* Progress Header */}

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">

              <span className="font-semibold text-gray-700">
                Overall Progress
              </span>

              <span className="font-bold text-blue-600">
                {progress.learning_progress}%
              </span>

            </div>

            {/* Progress Bar */}

            <div className="w-full bg-gray-200 rounded-full h-4 sm:h-5 overflow-hidden">

              <div
                className="bg-blue-600 h-4 sm:h-5 rounded-full transition-all duration-500"
                style={{
                  width: `${progress.learning_progress}%`,
                }}
              ></div>

            </div>

            {/* ==========================================
                SESSION STATISTICS
            ========================================== */}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6 sm:mt-8">

              {/* Total */}

              <div className="bg-blue-50 rounded-lg p-4 sm:p-5">

                <p className="text-gray-600 text-sm sm:text-base">
                  Total Sessions
                </p>

                <p className="text-2xl sm:text-3xl font-bold text-blue-600 mt-2">
                  {progress.total_sessions}
                </p>

              </div>

              {/* Completed */}

              <div className="bg-green-50 rounded-lg p-4 sm:p-5">

                <p className="text-gray-600 text-sm sm:text-base">
                  Completed Sessions
                </p>

                <p className="text-2xl sm:text-3xl font-bold text-green-600 mt-2">
                  {progress.completed_sessions}
                </p>

              </div>

              {/* Cancelled */}

              <div className="bg-red-50 rounded-lg p-4 sm:p-5">

                <p className="text-gray-600 text-sm sm:text-base">
                  Cancelled Sessions
                </p>

                <p className="text-2xl sm:text-3xl font-bold text-red-600 mt-2">
                  {progress.cancelled_sessions}
                </p>

              </div>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}

export default StudentDashboard;