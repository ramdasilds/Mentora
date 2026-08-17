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

  if (!user || !progress) {
    return (
      <div className="flex bg-gray-100 min-h-screen">
        <Sidebar />

        <div className="flex-1 ml-64">
          <div className="flex items-center justify-center h-screen">
            <h2 className="text-xl font-semibold">
              Loading Progress...
            </h2>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 ml-64">

        {/* Topbar */}
        <Topbar user={user} />

        <div className="p-8">

          {/* Header */}
          <div className="mb-8">

            <h1 className="text-4xl font-bold text-gray-800">
              My Progress
            </h1>

            <p className="text-gray-500 mt-2">
              Track your learning journey and mentor sessions.
            </p>

          </div>

          {/* Progress Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Total Sessions */}
            <div className="bg-white rounded-2xl shadow-lg p-6">

              <div className="text-4xl mb-3">
                📚
              </div>

              <p className="text-gray-500">
                Total Sessions
              </p>

              <h2 className="text-4xl font-bold text-blue-600 mt-2">
                {progress.total_sessions}
              </h2>

            </div>

            {/* Completed Sessions */}
            <div className="bg-white rounded-2xl shadow-lg p-6">

              <div className="text-4xl mb-3">
                ✅
              </div>

              <p className="text-gray-500">
                Completed Sessions
              </p>

              <h2 className="text-4xl font-bold text-green-600 mt-2">
                {progress.completed_sessions}
              </h2>

            </div>

            {/* Cancelled Sessions */}
            <div className="bg-white rounded-2xl shadow-lg p-6">

              <div className="text-4xl mb-3">
                ❌
              </div>

              <p className="text-gray-500">
                Cancelled Sessions
              </p>

              <h2 className="text-4xl font-bold text-red-600 mt-2">
                {progress.cancelled_sessions}
              </h2>

            </div>

          </div>

          {/* Overall Progress */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mt-8">

            <div className="flex justify-between items-center mb-4">

              <div>

                <h2 className="text-2xl font-bold text-gray-800">
                  Learning Progress
                </h2>

                <p className="text-gray-500 mt-1">
                  Your overall learning progress
                </p>

              </div>

              <span className="text-3xl font-bold text-blue-600">
                {progress.learning_progress}%
              </span>

            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-6 overflow-hidden">

              <div
                className="bg-blue-600 h-6 rounded-full transition-all duration-700"
                style={{
                  width: `${progress.learning_progress}%`,
                }}
              ></div>

            </div>

          </div>

          {/* Session Summary */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mt-8">

            <h2 className="text-2xl font-bold mb-6">
              Session Summary
            </h2>

            <div className="space-y-5">

              <div>

                <div className="flex justify-between mb-2">

                  <span className="font-semibold">
                    Total Sessions
                  </span>

                  <span>
                    {progress.total_sessions}
                  </span>

                </div>

                <div className="w-full bg-gray-200 rounded-full h-3">

                  <div
                    className="bg-blue-500 h-3 rounded-full"
                    style={{
                      width:
                        progress.total_sessions > 0
                          ? "100%"
                          : "0%",
                    }}
                  ></div>

                </div>

              </div>

              <div>

                <div className="flex justify-between mb-2">

                  <span className="font-semibold">
                    Completed Sessions
                  </span>

                  <span>
                    {progress.completed_sessions}
                  </span>

                </div>

                <div className="w-full bg-gray-200 rounded-full h-3">

                  <div
                    className="bg-green-500 h-3 rounded-full"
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
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8 mt-8 text-center">

              <div className="text-5xl mb-4">
                🎯
              </div>

              <h2 className="text-2xl font-bold text-gray-800">
                Start Your Learning Journey
              </h2>

              <p className="text-gray-600 mt-2">
                Book your first mentor session to start
                tracking your progress.
              </p>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default Progress;