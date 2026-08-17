import { useEffect, useState } from "react";
import api from "../api/axios";

function AdminPayments() {
  const [payments, setPayments] = useState([]);
  const [summary, setSummary] = useState({
    total_payments: 0,
    paid_payments: 0,
    created_payments: 0,
    failed_payments: 0,
    refunded_payments: 0,
    total_revenue: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // LOAD ADMIN PAYMENTS
  // ==========================================

  const loadPayments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("payments/admin/");

      console.log("Admin Payments:", response.data);

      setPayments(response.data.payments || []);

      setSummary({
        total_payments: response.data.total_payments || 0,
        paid_payments: response.data.paid_payments || 0,
        created_payments: response.data.created_payments || 0,
        failed_payments: response.data.failed_payments || 0,
        refunded_payments: response.data.refunded_payments || 0,
        total_revenue: response.data.total_revenue || 0,
      });
    } catch (err) {
      console.error("Admin Payments Error:", err);

      if (err.response?.status === 401) {
        setError(
          "Authentication failed. Please login again as admin."
        );
      } else if (err.response?.status === 403) {
        setError(
          "Admin access required."
        );
      } else {
        setError(
          err.response?.data?.detail ||
          "Failed to load payments."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPayments();
  }, []);

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <h2 className="text-xl font-semibold">
          Loading Payments...
        </h2>
      </div>
    );
  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-xl shadow p-8 text-center">
            <h2 className="text-xl font-bold text-red-600 mb-3">
              Payment Loading Failed
            </h2>

            <p className="text-gray-600 mb-5">
              {error}
            </p>

            <button
              onClick={loadPayments}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-7xl mx-auto">

        {/* ========================================== */}
        {/* HEADER */}
        {/* ========================================== */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

          <div>
            <h1 className="text-3xl font-bold">
              Payment Management
            </h1>

            <p className="text-gray-500 mt-1">
              Monitor all student payments and revenue
            </p>
          </div>

          <button
            onClick={loadPayments}
            className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
          >
            Refresh Payments
          </button>

        </div>

        {/* ========================================== */}
        {/* SUMMARY */}
        {/* ========================================== */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

          {/* Total Payments */}

          <div className="bg-white rounded-xl shadow p-6">

            <p className="text-gray-500">
              Total Payments
            </p>

            <h2 className="text-3xl font-bold mt-2">
              {summary.total_payments}
            </h2>

          </div>

          {/* Paid */}

          <div className="bg-white rounded-xl shadow p-6">

            <p className="text-gray-500">
              Paid Payments
            </p>

            <h2 className="text-3xl font-bold text-green-600 mt-2">
              {summary.paid_payments}
            </h2>

          </div>

          {/* Pending */}

          <div className="bg-white rounded-xl shadow p-6">

            <p className="text-gray-500">
              Created / Pending
            </p>

            <h2 className="text-3xl font-bold text-yellow-600 mt-2">
              {summary.created_payments}
            </h2>

          </div>

          {/* Revenue */}

          <div className="bg-white rounded-xl shadow p-6">

            <p className="text-gray-500">
              Total Revenue
            </p>

            <h2 className="text-3xl font-bold text-blue-600 mt-2">
              ₹{Number(summary.total_revenue).toFixed(2)}
            </h2>

          </div>

        </div>

        {/* ========================================== */}
        {/* PAYMENT TABLE */}
        {/* ========================================== */}

        <div className="bg-white rounded-xl shadow overflow-hidden">

          <div className="p-6 border-b">

            <h2 className="text-xl font-bold">
              All Payments ({payments.length})
            </h2>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-gray-50">

                <tr>

                  <th className="text-left p-4">
                    ID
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
                    Amount
                  </th>

                  <th className="text-left p-4">
                    Payment ID
                  </th>

                  <th className="text-left p-4">
                    Status
                  </th>

                  <th className="text-left p-4">
                    Booking
                  </th>

                </tr>

              </thead>

              <tbody>

                {payments.length === 0 ? (

                  <tr>

                    <td
                      colSpan="8"
                      className="text-center p-8 text-gray-500"
                    >
                      No payments found.
                    </td>

                  </tr>

                ) : (

                  payments.map((payment) => (

                    <tr
                      key={payment.id}
                      className="border-t hover:bg-gray-50"
                    >

                      <td className="p-4">
                        #{payment.id}
                      </td>

                      <td className="p-4 font-medium">
                        {payment.student || "N/A"}
                      </td>

                      <td className="p-4">
                        {payment.mentor || "N/A"}
                      </td>

                      <td className="p-4">
                        {payment.service || "N/A"}
                      </td>

                      <td className="p-4 font-semibold">
                        ₹{payment.amount}
                      </td>

                      <td className="p-4 text-sm">
                        {payment.payment_id || "N/A"}
                      </td>

                      <td className="p-4">

                        {payment.status === "Paid" ? (

                          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                            Paid
                          </span>

                        ) : payment.status === "Failed" ? (

                          <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
                            Failed
                          </span>

                        ) : payment.status === "Refunded" ? (

                          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                            Refunded
                          </span>

                        ) : (

                          <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
                            {payment.status || "Created"}
                          </span>

                        )}

                      </td>

                      <td className="p-4">

                        <span
                          className={
                            payment.booking_status === "Accepted"
                              ? "bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
                              : "bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                          }
                        >
                          {payment.booking_status || "N/A"}
                        </span>

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminPayments;