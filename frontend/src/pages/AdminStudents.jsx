import { useEffect, useState } from "react";
import api from "../api/axios";

function AdminStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);

  // ==========================================
  // LOAD STUDENTS
  // ==========================================

  const loadStudents = async (showRefresh = false) => {
    try {
      if (showRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const response = await api.get("accounts/admin/students/");

      console.log("Students API:", response.data);

      setStudents(
        Array.isArray(response.data)
          ? response.data
          : response.data.results || []
      );
    } catch (error) {
      console.error("Students Error:", error);

      setError(
        error.response?.data?.detail ||
          "Unable to load students."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // ==========================================
  // DELETE STUDENT
  // ==========================================

  const deleteStudent = async (studentId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await api.delete(
        `accounts/admin/students/${studentId}/`
      );

      setStudents((prevStudents) =>
        prevStudents.filter(
          (student) => student.id !== studentId
        )
      );

      setSelectedStudent(null);

      alert("Student deleted successfully.");
    } catch (error) {
      console.error(
        "Delete Student Error:",
        error
      );

      alert(
        error.response?.data?.detail ||
          "Failed to delete student."
      );
    }
  };

  // ==========================================
  // SEARCH
  // ==========================================

  const filteredStudents = students.filter(
    (student) => {
      const searchText = search.toLowerCase();

      const name =
        `${student.first_name || ""} ${
          student.last_name || ""
        }`.toLowerCase();

      const username =
        (student.username || "").toLowerCase();

      const email =
        (student.email || "").toLowerCase();

      const college =
        (student.college || "").toLowerCase();

      const course =
        (student.course || "").toLowerCase();

      return (
        name.includes(searchText) ||
        username.includes(searchText) ||
        email.includes(searchText) ||
        college.includes(searchText) ||
        course.includes(searchText)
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
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600 mx-auto"></div>

          <p className="mt-4 text-gray-600 font-semibold">
            Loading Students...
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      {/* ==========================================
          HEADER
      ========================================== */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">

        <div>
          <h1 className="text-3xl font-bold">
            Student Management
          </h1>

          <p className="text-gray-500 mt-2">
            Manage all registered students
          </p>
        </div>

        <div className="flex items-center gap-4">

          {/* COUNT */}

          <div className="bg-white rounded-xl shadow px-6 py-4">
            <p className="text-gray-500 text-sm">
              Total Students
            </p>

            <p className="text-3xl font-bold text-blue-600">
              {students.length}
            </p>
          </div>

          {/* REFRESH */}

          <button
            onClick={() => loadStudents(true)}
            disabled={refreshing}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-5 py-3 rounded-lg font-semibold transition"
          >
            {refreshing
              ? "Refreshing..."
              : "🔄 Refresh"}
          </button>

        </div>

      </div>

      {/* ==========================================
          ERROR
      ========================================== */}

      {error && (
        <div className="bg-red-100 border border-red-300 text-red-700 p-4 rounded-lg mb-6 flex justify-between items-center">

          <span>{error}</span>

          <button
            onClick={() => loadStudents()}
            className="bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Retry
          </button>

        </div>
      )}

      {/* ==========================================
          SEARCH
      ========================================== */}

      <div className="bg-white rounded-xl shadow p-5 mb-6">

        <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">

          <div className="flex-1">

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="🔍 Search by name, username, email, college or course..."
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          <div className="text-gray-600 text-sm">
            Showing{" "}
            <strong>
              {filteredStudents.length}
            </strong>{" "}
            of{" "}
            <strong>
              {students.length}
            </strong>{" "}
            students
          </div>

        </div>

      </div>

      {/* ==========================================
          STUDENTS TABLE
      ========================================== */}

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-50 border-b">

              <tr>

                <th className="text-left p-4">
                  #
                </th>

                <th className="text-left p-4">
                  Student
                </th>

                <th className="text-left p-4">
                  Username
                </th>

                <th className="text-left p-4">
                  Email
                </th>

                <th className="text-left p-4">
                  College
                </th>

                <th className="text-left p-4">
                  Course
                </th>

                <th className="text-left p-4">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {filteredStudents.length === 0 ? (

                <tr>

                  <td
                    colSpan="7"
                    className="text-center p-12 text-gray-500"
                  >

                    <div className="text-5xl mb-3">
                      👨‍🎓
                    </div>

                    <p className="text-lg font-semibold">
                      No students found
                    </p>

                    <p className="text-sm mt-1">
                      Try changing your search.
                    </p>

                  </td>

                </tr>

              ) : (

                filteredStudents.map(
                  (student, index) => {

                    const fullName =
                      `${student.first_name || ""} ${
                        student.last_name || ""
                      }`.trim();

                    return (
                      <tr
                        key={student.id}
                        className="border-t hover:bg-gray-50 transition"
                      >

                        {/* NUMBER */}

                        <td className="p-4 text-gray-500">
                          {index + 1}
                        </td>

                        {/* STUDENT */}

                        <td className="p-4">

                          <div className="flex items-center gap-3">

                            <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold">
                              {(student.first_name ||
                                student.username ||
                                "S")
                                .charAt(0)
                                .toUpperCase()}
                            </div>

                            <div>

                              <p className="font-semibold">
                                {fullName ||
                                  "Unnamed Student"}
                              </p>

                              <p className="text-xs text-gray-500">
                                Student
                              </p>

                            </div>

                          </div>

                        </td>

                        {/* USERNAME */}

                        <td className="p-4">
                          {student.username ||
                            "N/A"}
                        </td>

                        {/* EMAIL */}

                        <td className="p-4">
                          {student.email ||
                            "N/A"}
                        </td>

                        {/* COLLEGE */}

                        <td className="p-4">
                          {student.college ||
                            "N/A"}
                        </td>

                        {/* COURSE */}

                        <td className="p-4">
                          {student.course ||
                            "N/A"}
                        </td>

                        {/* ACTION */}

                        <td className="p-4">

                          <div className="flex gap-2">

                            <button
                              onClick={() =>
                                setSelectedStudent(
                                  student
                                )
                              }
                              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
                            >
                              View
                            </button>

                            <button
                              onClick={() =>
                                deleteStudent(
                                  student.id
                                )
                              }
                              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
                            >
                              Delete
                            </button>

                          </div>

                        </td>

                      </tr>
                    );
                  }
                )

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* ==========================================
          STUDENT DETAILS MODAL
      ========================================== */}

      {selectedStudent && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">

          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6">

            {/* HEADER */}

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-2xl font-bold">
                Student Details
              </h2>

              <button
                onClick={() =>
                  setSelectedStudent(null)
                }
                className="text-gray-500 hover:text-gray-800 text-2xl"
              >
                ×
              </button>

            </div>

            {/* PROFILE */}

            <div className="flex items-center gap-4 mb-6">

              <div className="w-16 h-16 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-2xl font-bold">
                {(selectedStudent.first_name ||
                  selectedStudent.username ||
                  "S")
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div>

                <h3 className="text-xl font-bold">
                  {selectedStudent.first_name || ""}{" "}
                  {selectedStudent.last_name || ""}
                </h3>

                <p className="text-gray-500">
                  @{selectedStudent.username}
                </p>

              </div>

            </div>

            {/* DETAILS */}

            <div className="space-y-4">

              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-500">
                  Email
                </p>

                <p className="font-semibold">
                  {selectedStudent.email ||
                    "N/A"}
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-500">
                  College
                </p>

                <p className="font-semibold">
                  {selectedStudent.college ||
                    "N/A"}
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-500">
                  Course
                </p>

                <p className="font-semibold">
                  {selectedStudent.course ||
                    "N/A"}
                </p>
              </div>

              {selectedStudent.phone && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500">
                    Phone
                  </p>

                  <p className="font-semibold">
                    {selectedStudent.phone}
                  </p>
                </div>
              )}

            </div>

            {/* FOOTER */}

            <div className="flex gap-3 mt-6">

              <button
                onClick={() =>
                  setSelectedStudent(null)
                }
                className="flex-1 border border-gray-300 py-3 rounded-lg hover:bg-gray-50 font-semibold"
              >
                Close
              </button>

              <button
                onClick={() =>
                  deleteStudent(
                    selectedStudent.id
                  )
                }
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold"
              >
                Delete Student
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}


export default AdminStudents;