import { useEffect, useState } from "react";
import api from "../api/axios";

function AdminMentors() {
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [actionLoading, setActionLoading] = useState(null);

  // ==========================================
  // LOAD ALL MENTORS
  // ==========================================

  const loadMentors = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("mentors/admin/");

      console.log("Mentors API:", response.data);

      setMentors(response.data);
    } catch (error) {
      console.error("Mentors Error:", error);

      setError(
        error.response?.data?.detail ||
          "Unable to load mentors."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMentors();
  }, []);

  // ==========================================
  // VERIFY / ACCEPT MENTOR
  // ==========================================

  const verifyMentor = async (mentorId) => {
    const confirmAccept = window.confirm(
      "Are you sure you want to accept this mentor?"
    );

    if (!confirmAccept) return;

    try {
      setActionLoading(mentorId);

      await api.patch(
        `mentors/admin/${mentorId}/verify/`
      );

      setMentors((prev) =>
        prev.map((mentor) =>
          mentor.id === mentorId
            ? {
                ...mentor,
                is_verified: true,
                available: false,
              }
            : mentor
        )
      );

      alert("Mentor accepted successfully.");
    } catch (error) {
      console.error(
        "Verify Mentor Error:",
        error
      );

      alert(
        error.response?.data?.detail ||
          "Failed to accept mentor."
      );
    } finally {
      setActionLoading(null);
    }
  };

  // ==========================================
  // REJECT / UNVERIFY MENTOR
  // ==========================================

  const rejectMentor = async (mentorId) => {
    const confirmReject = window.confirm(
      "Are you sure you want to reject this mentor?"
    );

    if (!confirmReject) return;

    try {
      setActionLoading(mentorId);

      await api.patch(
        `mentors/admin/${mentorId}/reject/`
      );

      setMentors((prev) =>
        prev.map((mentor) =>
          mentor.id === mentorId
            ? {
                ...mentor,
                is_verified: false,
                available: false,
              }
            : mentor
        )
      );

      alert("Mentor rejected successfully.");
    } catch (error) {
      console.error(
        "Reject Mentor Error:",
        error
      );

      alert(
        error.response?.data?.detail ||
          "Failed to reject mentor."
      );
    } finally {
      setActionLoading(null);
    }
  };

  // ==========================================
  // DELETE MENTOR
  // ==========================================

  const deleteMentor = async (mentorId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this mentor?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(
        `mentors/admin/${mentorId}/`
      );

      setMentors((prev) =>
        prev.filter(
          (mentor) => mentor.id !== mentorId
        )
      );

      alert("Mentor deleted successfully.");
    } catch (error) {
      console.error(
        "Delete Mentor Error:",
        error
      );

      alert(
        error.response?.data?.detail ||
          "Failed to delete mentor."
      );
    }
  };

  // ==========================================
  // SEARCH
  // ==========================================

  const filteredMentors = mentors.filter(
    (mentor) => {
      const searchText =
        search.toLowerCase();

      const name =
        mentor.user_name ||
        mentor.user?.username ||
        "";

      const expertise =
        mentor.expertise || "";

      const college =
        mentor.college || "";

      const email =
        mentor.user?.email || "";

      return (
        name
          .toLowerCase()
          .includes(searchText) ||
        expertise
          .toLowerCase()
          .includes(searchText) ||
        college
          .toLowerCase()
          .includes(searchText) ||
        email
          .toLowerCase()
          .includes(searchText)
      );
    }
  );

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>

          <h2 className="text-xl font-semibold">
            Loading Mentors...
          </h2>
        </div>
      </div>
    );
  }

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <div className="max-w-7xl mx-auto">

      {/* ==========================================
          HEADER
      ========================================== */}

      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">

        <div>
          <h1 className="text-3xl font-bold">
            Mentor Management
          </h1>

          <p className="text-gray-500 mt-1">
            Manage all registered mentors
          </p>
        </div>

        {/* TOTAL */}

        <div className="bg-white px-6 py-4 rounded-xl shadow">

          <p className="text-gray-500 text-sm">
            Total Mentors
          </p>

          <p className="text-3xl font-bold text-blue-600">
            {mentors.length}
          </p>

        </div>

      </div>

      {/* ==========================================
          ERROR
      ========================================== */}

      {error && (
        <div className="bg-red-100 border border-red-200 text-red-700 p-4 rounded-lg mb-6 flex justify-between items-center">

          <span>
            {error}
          </span>

          <button
            onClick={loadMentors}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
          >
            Retry
          </button>

        </div>
      )}

      {/* ==========================================
          SEARCH + REFRESH
      ========================================== */}

      <div className="bg-white rounded-xl shadow p-5 mb-6">

        <div className="flex flex-col md:flex-row gap-4">

          <input
            type="text"
            placeholder="Search by name, expertise, college or email..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={loadMentors}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            🔄 Refresh
          </button>

        </div>

        {search && (
          <p className="text-sm text-gray-500 mt-3">
            Showing {filteredMentors.length} of{" "}
            {mentors.length} mentors
          </p>
        )}

      </div>

      {/* ==========================================
          TABLE
      ========================================== */}

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-50">

              <tr>

                <th className="text-left p-4">
                  Name
                </th>

                <th className="text-left p-4">
                  Email
                </th>
                <th className="text-left-p4">
                  Phone
                </th>

                <th className="text-left p-4">
                  Expertise
                </th>

                <th className="text-left p-4">
                  Experience
                </th>

                <th className="text-left p-4">
                  College
                </th>

                <th className="text-left p-4">
                  Hourly Fee
                </th>

                <th className="text-left p-4">
                  Verification
                </th>

                <th className="text-left p-4">
                  Availability
                </th>

                <th className="text-left p-4">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {filteredMentors.length === 0 ? (

                <tr>

                  <td
                    colSpan="10"
                    className="text-center p-10 text-gray-500"
                  >
                    {search
                      ? "No mentors found for your search."
                      : "No mentors found."}
                  </td>

                </tr>

              ) : (

                filteredMentors.map(
                  (mentor) => (

                    <tr
                      key={mentor.id}
                      className="border-t hover:bg-gray-50 transition"
                    >

                      {/* NAME */}

                      <td className="p-4">

                        <div className="flex items-center gap-3">

                          {mentor.profile_image ? (

                            <img
                              src={
                                mentor.profile_image
                              }
                              alt={
                                mentor.name ||
                                "Mentor"
                              }
                              className="w-10 h-10 rounded-full object-cover"
                            />

                          ) : (

                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                              👨‍🏫
                            </div>

                          )}

                          <div>

                            <p className="font-semibold">

                              {mentor.name ||
                                mentor.user_name ||
                                mentor.user?.username ||
                                "N/A"}

                            </p>

                            <p className="text-xs text-gray-500">
                              ID: {mentor.id}
                            </p>

                          </div>

                        </div>

                      </td>

                      {/* EMAIL */}

                      <td className="p-4">

                        {mentor.email ||
                          mentor.user?.email ||
                          "N/A"}

                      </td>
                      <td className="p-4">
                        {mentor.phone || "N/A"}
                      </td>

                      {/* EXPERTISE */}

                      <td className="p-4">

                        <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">

                          {mentor.expertise ||
                            "N/A"}

                        </span>

                      </td>

                      {/* EXPERIENCE */}

                      <td className="p-4">

                        {mentor.experience || 0}{" "}
                        years

                      </td>

                      {/* COLLEGE */}

                      <td className="p-4">

                        {mentor.college ||
                          "N/A"}

                      </td>

                      {/* FEE */}

                      <td className="p-4">

                        <span className="font-semibold text-green-600">
                          ₹
                          {mentor.hourly_fee ||
                            0}
                        </span>

                      </td>

                      {/* VERIFICATION */}

                      <td className="p-4">

                        {mentor.is_verified ? (

                          <div className="flex flex-col gap-2">

                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium w-fit">
                              ✓ Verified
                            </span>

                            <button
                              onClick={() =>
                                rejectMentor(
                                  mentor.id
                                )
                              }
                              disabled={
                                actionLoading ===
                                mentor.id
                              }
                              className="bg-orange-500 text-white px-3 py-1 rounded-lg hover:bg-orange-600 transition disabled:opacity-50 w-fit"
                            >
                              {actionLoading ===
                              mentor.id
                                ? "Processing..."
                                : "Reject"}
                            </button>

                          </div>

                        ) : (

                          <div className="flex flex-col gap-2">

                            <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium w-fit">
                              ⏳ Pending
                            </span>

                            <button
                              onClick={() =>
                                verifyMentor(
                                  mentor.id
                                )
                              }
                              disabled={
                                actionLoading ===
                                mentor.id
                              }
                              className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700 transition disabled:opacity-50 w-fit"
                            >
                              {actionLoading ===
                              mentor.id
                                ? "Processing..."
                                : "✓ Accept"}
                            </button>

                          </div>

                        )}

                      </td>

                      {/* AVAILABLE */}

                      <td className="p-4">

                        {mentor.available ? (

                          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                            ✓ Available
                          </span>

                        ) : (

                          <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                            ✕ Unavailable
                          </span>

                        )}

                      </td>

                      {/* ACTION */}

                      <td className="p-4">

                        <button
                          onClick={() =>
                            deleteMentor(
                              mentor.id
                            )
                          }
                          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                        >
                          🗑 Delete
                        </button>

                      </td>

                    </tr>

                  )
                )

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default AdminMentors;