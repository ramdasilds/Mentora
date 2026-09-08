import { useEffect, useState } from "react";
import api from "../api/axios";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

function Progress() {
  const [user, setUser] = useState(null);
  const [progress, setProgress] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const profileResponse = await api.get("accounts/profile/");
      setUser(profileResponse.data);

      const progressResponse = await api.get("progress/my-progress/");
      console.log("Progress:", progressResponse.data);

      setProgress(progressResponse.data);
    } catch (error) {
      console.log("Progress Page Error:", error);
    }
  };

  // Loading
  if (!user || !progress) {
    return (
      <div className="flex bg-gray-100 min-h-screen w-full overflow-x-hidden">
        <Sidebar />

        <div className="flex-1 md:ml-64 min-w-0 w-full">
          <div className="flex items-center justify-center min-h-screen px-4">
            <h2 className="text-lg sm:text-xl font-semibold text-center">
              Loading Progress...
            </h2>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex bg-gray-100 min-h-screen w-full overflow-x-hidden">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 md:ml-64 min-w-0 w-full">

        {/* Topbar */}
        <Topbar user={user} />

        {/* Page Content */}
        <div className="p-4 sm:p-6 md:p-8">

          {/* Header */}
          <div className="mb-6 sm:mb-8">

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              My Progress
            </h1>

            <p className="text-sm sm:text-base text-gray-500 mt-2">
              Track your learning journey and mentor sessions.
            </p>

          </div>

          {/* Progress Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">

            {/* Total Sessions */}
            <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">

              <div className="text-3xl sm:text-4xl mb-3">
                📚
              </div>

              <p className="text-sm sm:text-base text-gray-500">
                Total Sessions
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold text-blue-600 mt-2">
                {progress.total_sessions}
              </h2>

            </div>

            {/* Completed Sessions */}
            <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">

              <div className="text-3xl sm:text-4xl mb-3">
                ✅
              </div>

              <p className="text-sm sm:text-base text-gray-500">
                Completed Sessions
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold text-green-600 mt-2">
                {progress.completed_sessions}
              </h2>

            </div>

            {/* Cancelled Sessions */}
            <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">

              <div className="text-3xl sm:text-4xl mb-3">
                ❌
              </div>

              <p className="text-sm sm:text-base text-gray-500">
                Cancelled Sessions
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold text-red-600 mt-2">
                {progress.cancelled_sessions}
              </h2>

            </div>

          </div>

          {/* Overall Progress */}
          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 mt-6 sm:mt-8">

            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4">

              <div>

                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                  Learning Progress
                </h2>

                <p className="text-sm sm:text-base text-gray-500 mt-1">
                  Your overall learning progress
                </p>

              </div>

              <span className="text-2xl sm:text-3xl font-bold text-blue-600">
                {progress.learning_progress}%
              </span>

            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-4 sm:h-6 overflow-hidden">

              <div
                className="bg-blue-600 h-4 sm:h-6 rounded-full transition-all duration-700"
                style={{
                  width: `${Math.min(
                    Math.max(progress.learning_progress || 0, 0),
                    100
                  )}%`,
                }}
              ></div>

            </div>

          </div>

          {/* Session Summary */}
          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 mt-6 sm:mt-8">

            <h2 className="text-xl sm:text-2xl font-bold mb-5 sm:mb-6">
              Session Summary
            </h2>

            <div className="space-y-5">

              {/* Total Sessions */}
              <div>

                <div className="flex justify-between items-center gap-3 mb-2">

                  <span className="font-semibold text-sm sm:text-base">
                    Total Sessions
                  </span>

                  <span className="text-sm sm:text-base font-medium">
                    {progress.total_sessions}
                  </span>

                </div>

                <div className="w-full bg-gray-200 rounded-full h-2.5 sm:h-3">

                  <div
                    className="bg-blue-500 h-2.5 sm:h-3 rounded-full"
                    style={{
                      width:
                        progress.total_sessions > 0
                          ? "100%"
                          : "0%",
                    }}
                  ></div>

                </div>

              </div>

              {/* Completed Sessions */}
              <div>

                <div className="flex justify-between items-center gap-3 mb-2">

                  <span className="font-semibold text-sm sm:text-base">
                    Completed Sessions
                  </span>

                  <span className="text-sm sm:text-base font-medium">
                    {progress.completed_sessions}
                  </span>

                </div>

                <div className="w-full bg-gray-200 rounded-full h-2.5 sm:h-3">

                  <div
                    className="bg-green-500 h-2.5 sm:h-3 rounded-full transition-all duration-500"
                    style={{
                      width:
                        progress.total_sessions > 0
                          ? `${Math.min(
                              (progress.completed_sessions /
                                progress.total_sessions) *
                                100,
                              100
                            )}%`
                          : "0%",
                    }}
                  ></div>

                </div>

              </div>

            </div>

          </div>

          {/* Empty State */}
          {progress.total_sessions === 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 sm:p-8 mt-6 sm:mt-8 text-center">

              <div className="text-4xl sm:text-5xl mb-4">
                🎯
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                Start Your Learning Journey
              </h2>

              <p className="text-sm sm:text-base text-gray-600 mt-2 max-w-xl mx-auto">
                Book your first mentor session to start tracking
                your progress.
              </p>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default Progress;