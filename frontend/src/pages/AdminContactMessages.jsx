import { useEffect, useState } from "react";
import api from "../api/axios";

function AdminContactMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchMessages = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const response = await api.get("contact/admin/");

      console.log("Contact Messages:", response.data);

      // Supports normal list and paginated response
      const data = response.data;

      setMessages(
        Array.isArray(data)
          ? data
          : data.results || []
      );
    } catch (error) {
      console.error("Contact Messages Error:", error);

      setError(
        error.response?.data?.detail ||
          "Failed to load contact messages."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // ==============================
  // MARK READ / UNREAD
  // ==============================
  const toggleRead = async (id, currentStatus) => {
    try {
      await api.patch(`contact/admin/${id}/`, {
        is_read: !currentStatus,
      });

      setMessages((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                is_read: !currentStatus,
              }
            : item
        )
      );
    } catch (error) {
      console.error("Update read status error:", error);

      alert(
        error.response?.data?.detail ||
          "Failed to update message status."
      );
    }
  };

  // ==============================
  // DELETE MESSAGE
  // ==============================
  const deleteMessage = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this contact message?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`contact/admin/${id}/`);

      setMessages((prev) =>
        prev.filter((item) => item.id !== id)
      );
    } catch (error) {
      console.error("Delete message error:", error);

      alert(
        error.response?.data?.detail ||
          "Failed to delete message."
      );
    }
  };

  // ==============================
  // DATE FORMAT
  // ==============================
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // ==============================
  // LOADING
  // ==============================
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>

          <h2 className="text-lg font-semibold text-gray-800">
            Loading Contact Messages...
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-3 py-5 sm:px-5 sm:py-6 md:px-8 md:py-8">
      <div className="max-w-7xl mx-auto">

        {/* ==============================
            HEADER
        ============================== */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-7">

          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Contact Messages
            </h1>

            <p className="text-gray-500 mt-1">
              Messages received from the Mentorazone contact form
            </p>
          </div>

          <button
            onClick={() => fetchMessages(true)}
            disabled={refreshing}
            className="w-full sm:w-auto bg-gray-800 text-white px-5 py-3 rounded-lg font-semibold hover:bg-gray-900 disabled:opacity-50 transition"
          >
            {refreshing ? "Refreshing..." : "🔄 Refresh"}
          </button>
        </div>

        {/* ==============================
            ERROR
        ============================== */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-5 mb-6">
            <p className="font-semibold">
              Failed to load messages
            </p>

            <p className="text-sm mt-1">
              {error}
            </p>

            <button
              onClick={() => fetchMessages()}
              className="mt-3 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* ==============================
            STAT CARDS
        ============================== */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">

          {/* TOTAL */}
          <div className="bg-white rounded-2xl shadow p-5 sm:p-6 border-l-4 border-pink-500">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-gray-500 text-sm">
                  Total Contact Messages
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold mt-2">
                  {messages.length}
                </h2>
              </div>

              <div className="text-4xl">
                📩
              </div>

            </div>
          </div>

          {/* UNREAD */}
          <div className="bg-white rounded-2xl shadow p-5 sm:p-6 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-gray-500 text-sm">
                  Unread Messages
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold mt-2 text-orange-600">
                  {
                    messages.filter(
                      (item) => !item.is_read
                    ).length
                  }
                </h2>
              </div>

              <div className="text-4xl">
                🔔
              </div>

            </div>
          </div>

          {/* READ */}
          <div className="bg-white rounded-2xl shadow p-5 sm:p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-gray-500 text-sm">
                  Read Messages
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold mt-2 text-green-600">
                  {
                    messages.filter(
                      (item) => item.is_read
                    ).length
                  }
                </h2>
              </div>

              <div className="text-4xl">
                ✅
              </div>

            </div>
          </div>

        </div>

        {/* ==============================
            MESSAGES
        ============================== */}
        <div className="bg-white rounded-2xl shadow overflow-hidden">

          <div className="p-5 sm:p-6 border-b">
            <h2 className="text-xl sm:text-2xl font-bold">
              Received Messages
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Latest contact form submissions
            </p>
          </div>

          {messages.length > 0 ? (
            <div className="overflow-x-auto">

              <table className="w-full min-w-[1250px]">

                <thead className="bg-gray-50">

                  <tr>

                    <th className="text-left p-4 text-sm font-semibold">
                      #
                    </th>

                    <th className="text-left p-4 text-sm font-semibold">
                      Status
                    </th>

                    <th className="text-left p-4 text-sm font-semibold">
                      Name
                    </th>

                    <th className="text-left p-4 text-sm font-semibold">
                      Email
                    </th>

                    <th className="text-left p-4 text-sm font-semibold">
                      Phone
                    </th>

                    <th className="text-left p-4 text-sm font-semibold">
                      Subject
                    </th>

                    <th className="text-left p-4 text-sm font-semibold">
                      Message
                    </th>

                    <th className="text-left p-4 text-sm font-semibold">
                      Date
                    </th>

                    <th className="text-left p-4 text-sm font-semibold">
                      Actions
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {messages.map((item, index) => (

                    <tr
                      key={item.id}
                      className={`border-t transition ${
                        item.is_read
                          ? "hover:bg-gray-50"
                          : "bg-orange-50 hover:bg-orange-100"
                      }`}
                    >

                      {/* NUMBER */}
                      <td className="p-4 text-sm text-gray-500">
                        {index + 1}
                      </td>

                      {/* STATUS */}
                      <td className="p-4">

                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                            item.is_read
                              ? "bg-green-100 text-green-700"
                              : "bg-orange-100 text-orange-700"
                          }`}
                        >
                          {item.is_read
                            ? "✓ Read"
                            : "● Unread"}
                        </span>

                      </td>

                      {/* NAME */}
                      <td className="p-4 font-semibold text-gray-800">
                        {item.name || "N/A"}
                      </td>

                      {/* EMAIL */}
                      <td className="p-4">

                        <a
                          href={`mailto:${item.email}`}
                          className="text-blue-600 hover:underline"
                        >
                          {item.email || "N/A"}
                        </a>

                      </td>

                      {/* PHONE */}
                      <td className="p-4">

                        {item.phone ? (
                          <a
                            href={`tel:${item.phone}`}
                            className="text-gray-700 hover:text-blue-600"
                          >
                            {item.phone}
                          </a>
                        ) : (
                          "N/A"
                        )}

                      </td>

                      {/* SUBJECT */}
                      <td className="p-4">

                        <span className="inline-block bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">
                          {item.subject || "N/A"}
                        </span>

                      </td>

                      {/* MESSAGE */}
                      <td className="p-4 max-w-xs">

                        <p className="text-gray-700 whitespace-normal break-words">
                          {item.message || "N/A"}
                        </p>

                      </td>

                      {/* DATE */}
                      <td className="p-4 text-sm text-gray-500 whitespace-nowrap">
                        {formatDate(item.created_at)}
                      </td>

                      {/* ACTIONS */}
                      <td className="p-4">

                        <div className="flex flex-col gap-2 min-w-[135px]">

                          {/* REPLY */}
                          <a
                            href={`mailto:${item.email}?subject=${encodeURIComponent(
                              `Re: ${
                                item.subject ||
                                "Your message"
                              }`
                            )}`}
                            className="bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-semibold text-center hover:bg-blue-700 transition"
                          >
                            📧 Reply
                          </a>

                          {/* MARK READ / UNREAD */}
                          <button
                            onClick={() =>
                              toggleRead(
                                item.id,
                                item.is_read
                              )
                            }
                            className={`px-3 py-2 rounded-lg text-sm font-semibold transition ${
                              item.is_read
                                ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                                : "bg-green-100 text-green-700 hover:bg-green-200"
                            }`}
                          >
                            {item.is_read
                              ? "↩ Mark Unread"
                              : "✓ Mark Read"}
                          </button>

                          {/* DELETE */}
                          <button
                            onClick={() =>
                              deleteMessage(item.id)
                            }
                            className="bg-red-100 text-red-700 px-3 py-2 rounded-lg text-sm font-semibold hover:bg-red-200 transition"
                          >
                            🗑️ Delete
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          ) : (

            <div className="text-center p-12">

              <div className="text-5xl mb-4">
                📭
              </div>

              <h3 className="text-xl font-semibold text-gray-700">
                No Contact Messages
              </h3>

              <p className="text-gray-500 mt-2">
                No messages have been received yet.
              </p>

            </div>

          )}

        </div>

      </div>
    </div>
  );
}

export default AdminContactMessages;