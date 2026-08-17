import { useEffect, useState } from "react";
import api from "../api/axios";
import {
  Search,
  Eye,
  Trash2,
  CheckCircle,
  XCircle,
} from "lucide-react";

function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // =====================================================
  // LOAD BOOKINGS
  // =====================================================

  const loadBookings = async () => {
    try {
      setLoading(true);

      const response = await api.get(
        "bookings/admin/"
      );

      console.log(
        "Admin Bookings:",
        response.data
      );

      setBookings(response.data);

    } catch (error) {
      console.error(
        "Admin Bookings Error:",
        error
      );

      console.log(
        "Backend:",
        error.response?.data
      );

      alert(
        error.response?.data?.detail ||
        "Unable to load bookings."
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  // =====================================================
  // FILTER + SEARCH
  // =====================================================

  const filteredBookings = bookings.filter(
    (booking) => {

      const student =
        booking.student_name || "";

      const mentor =
        booking.mentor_name || "";

      const service =
        booking.service_name || "";

      const search =
        searchTerm.toLowerCase();

      const matchesSearch =
        student
          .toLowerCase()
          .includes(search) ||

        mentor
          .toLowerCase()
          .includes(search) ||

        service
          .toLowerCase()
          .includes(search);

      const matchesStatus =
        filterStatus === "all" ||
        booking.status === filterStatus;

      return (
        matchesSearch &&
        matchesStatus
      );
    }
  );

  // =====================================================
  // STATUS COLOR
  // =====================================================

  const getStatusColor = (status) => {

    switch (status) {

      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      case "Accepted":
        return "bg-green-100 text-green-700";

      case "Rejected":
        return "bg-red-100 text-red-700";

      case "Completed":
        return "bg-blue-100 text-blue-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // =====================================================
  // DELETE BOOKING
  // =====================================================

  const deleteBooking = async (bookingId) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this booking?"
      );

    if (!confirmDelete) {
      return;
    }

    try {

      await api.delete(
        `bookings/admin/${bookingId}/`
      );

      setBookings((prev) =>
        prev.filter(
          (booking) =>
            booking.id !== bookingId
        )
      );

      alert(
        "Booking deleted successfully."
      );

    } catch (error) {

      console.error(
        "Delete Booking Error:",
        error
      );

      alert(
        error.response?.data?.detail ||
        "Failed to delete booking."
      );
    }
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto">

        <div className="bg-white rounded-xl shadow p-10 text-center">

          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto mb-4"></div>

          <p className="text-gray-500">
            Loading bookings...
          </p>

        </div>

      </div>
    );
  }

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="max-w-7xl mx-auto">

      {/* ================================================= */}
      {/* HEADER */}
      {/* ================================================= */}

      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">

        <div>

          <h1 className="text-3xl font-bold">
            Bookings Management
          </h1>

          <p className="text-gray-500 mt-1">
            Manage all student and mentor bookings
          </p>

        </div>

        <div className="bg-white rounded-xl shadow px-6 py-4">

          <p className="text-gray-500 text-sm">
            Total Bookings
          </p>

          <p className="text-3xl font-bold text-blue-600">
            {bookings.length}
          </p>

        </div>

      </div>

      {/* ================================================= */}
      {/* STATISTICS */}
      {/* ================================================= */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">

        <div className="bg-white rounded-xl shadow p-5">

          <p className="text-gray-500">
            Total
          </p>

          <p className="text-3xl font-bold mt-2">
            {bookings.length}
          </p>

        </div>

        <div className="bg-white rounded-xl shadow p-5">

          <p className="text-gray-500">
            Pending
          </p>

          <p className="text-3xl font-bold text-yellow-600 mt-2">

            {
              bookings.filter(
                (booking) =>
                  booking.status === "Pending"
              ).length
            }

          </p>

        </div>

        <div className="bg-white rounded-xl shadow p-5">

          <p className="text-gray-500">
            Accepted
          </p>

          <p className="text-3xl font-bold text-green-600 mt-2">

            {
              bookings.filter(
                (booking) =>
                  booking.status === "Accepted"
              ).length
            }

          </p>

        </div>

        <div className="bg-white rounded-xl shadow p-5">

          <p className="text-gray-500">
            Completed
          </p>

          <p className="text-3xl font-bold text-blue-600 mt-2">

            {
              bookings.filter(
                (booking) =>
                  booking.status === "Completed"
              ).length
            }

          </p>

        </div>

      </div>

      {/* ================================================= */}
      {/* SEARCH + FILTER */}
      {/* ================================================= */}

      <div className="bg-white rounded-xl shadow p-5 mb-6">

        <div className="flex flex-col md:flex-row gap-4">

          <div className="flex-1 relative">

            <Search
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search student, mentor or service..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(
                  e.target.value
                )
              }
              className="w-full border rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          <select
            value={filterStatus}
            onChange={(e) =>
              setFilterStatus(
                e.target.value
              )
            }
            className="border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >

            <option value="all">
              All Status
            </option>

            <option value="Pending">
              Pending
            </option>

            <option value="Accepted">
              Accepted
            </option>

            <option value="Rejected">
              Rejected
            </option>

            <option value="Completed">
              Completed
            </option>

          </select>

        </div>

      </div>

      {/* ================================================= */}
      {/* TABLE */}
      {/* ================================================= */}

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-50">

              <tr>

                <th className="text-left p-4">
                  #
                </th>

                <th className="text-left p-4">
                  Student
                </th>

                <th className="text-left p-4">
                  Mentor
                </th>

                <th className="text-left p-4">
                  Service
                </th>

                <th className="text-left p-4">
                  Date
                </th>

                <th className="text-left p-4">
                  Time
                </th>

                <th className="text-left p-4">
                  Status
                </th>

                <th className="text-left p-4">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {filteredBookings.length === 0 ? (

                <tr>

                  <td
                    colSpan="8"
                    className="text-center p-10 text-gray-500"
                  >
                    No bookings found.
                  </td>

                </tr>

              ) : (

                filteredBookings.map(
                  (booking, index) => (

                    <tr
                      key={booking.id}
                      className="border-t hover:bg-gray-50"
                    >

                      <td className="p-4 text-gray-500">
                        {index + 1}
                      </td>

                      <td className="p-4">

                        <div className="font-medium">
                          {
                            booking.student_name ||
                            "N/A"
                          }
                        </div>

                      </td>

                      <td className="p-4">

                        {
                          booking.mentor_name ||
                          "N/A"
                        }

                      </td>

                      <td className="p-4">

                        {
                          booking.service_name ||
                          "N/A"
                        }

                      </td>

                      <td className="p-4">
                        {booking.date}
                      </td>

                      <td className="p-4">
                        {booking.time}
                      </td>

                      <td className="p-4">

                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                            booking.status
                          )}`}
                        >

                          {booking.status}

                        </span>

                      </td>

                      <td className="p-4">

                        <div className="flex gap-2">

                          {/* VIEW */}

                          <button
                            onClick={() => {
                              setSelectedBooking(
                                booking
                              );
                              setShowModal(true);
                            }}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                            title="View"
                          >

                            <Eye size={18} />

                          </button>

                          {/* DELETE */}

                          <button
                            onClick={() =>
                              deleteBooking(
                                booking.id
                              )
                            }
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                            title="Delete"
                          >

                            <Trash2 size={18} />

                          </button>

                        </div>

                      </td>

                    </tr>

                  )
                )

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* ================================================= */}
      {/* VIEW MODAL */}
      {/* ================================================= */}

      {showModal &&
        selectedBooking && (

          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">

            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full p-6">

              <div className="flex justify-between items-center mb-6">

                <h2 className="text-2xl font-bold">
                  Booking Details
                </h2>

                <button
                  onClick={() =>
                    setShowModal(false)
                  }
                  className="text-gray-500 hover:text-gray-800 text-xl"
                >
                  ✕
                </button>

              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>

                  <p className="text-sm text-gray-500">
                    Student
                  </p>

                  <p className="font-semibold mt-1">
                    {
                      selectedBooking.student_name ||
                      "N/A"
                    }
                  </p>

                </div>

                <div>

                  <p className="text-sm text-gray-500">
                    Mentor
                  </p>

                  <p className="font-semibold mt-1">
                    {
                      selectedBooking.mentor_name ||
                      "N/A"
                    }
                  </p>

                </div>

                <div>

                  <p className="text-sm text-gray-500">
                    Service
                  </p>

                  <p className="font-semibold mt-1">
                    {
                      selectedBooking.service_name ||
                      "N/A"
                    }
                  </p>

                </div>

                <div>

                  <p className="text-sm text-gray-500">
                    Booking ID
                  </p>

                  <p className="font-semibold mt-1">
                    #{selectedBooking.id}
                  </p>

                </div>

                <div>

                  <p className="text-sm text-gray-500">
                    Date
                  </p>

                  <p className="font-semibold mt-1">
                    {selectedBooking.date}
                  </p>

                </div>

                <div>

                  <p className="text-sm text-gray-500">
                    Time
                  </p>

                  <p className="font-semibold mt-1">
                    {selectedBooking.time}
                  </p>

                </div>

                <div>

                  <p className="text-sm text-gray-500">
                    Status
                  </p>

                  <span
                    className={`inline-block mt-1 px-3 py-1 rounded-full text-sm ${getStatusColor(
                      selectedBooking.status
                    )}`}
                  >
                    {selectedBooking.status}
                  </span>

                </div>

                <div>

                  <p className="text-sm text-gray-500">
                    Created At
                  </p>

                  <p className="font-semibold mt-1">
                    {
                      selectedBooking.created_at
                        ? new Date(
                            selectedBooking.created_at
                          ).toLocaleString()
                        : "N/A"
                    }
                  </p>

                </div>

              </div>

              {selectedBooking.message && (

                <div className="mt-6">

                  <p className="text-sm text-gray-500 mb-2">
                    Student Message
                  </p>

                  <div className="bg-gray-50 rounded-lg p-4">
                    {selectedBooking.message}
                  </div>

                </div>

              )}

              <div className="flex justify-end mt-6">

                <button
                  onClick={() =>
                    setShowModal(false)
                  }
                  className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700"
                >
                  Close
                </button>

              </div>

            </div>

          </div>

        )}

    </div>
  );
}

export default AdminBookings;