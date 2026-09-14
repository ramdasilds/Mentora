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

      setMessages(response.data);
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

        {/* HEADER */}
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

        {/* ERROR */}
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

        {/* STAT CARD */}
        <div className="bg-white rounded-2xl shadow p-5 sm:p-6 mb-8 border-l-4 border-pink-500">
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

        {/* MESSAGES */}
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

              <table className="w-full min-w-[1000px]">

                <thead className="bg-gray-50">

                  <tr>
                    <th className="text-left p-4 text-sm font-semibold">
                      #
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
                  </tr>

                </thead>

                <tbody>

                  {messages.map((item, index) => (
                    <tr
                      key={item.id}
                      className="border-t hover:bg-gray-50 transition"
                    >

                      <td className="p-4 text-sm text-gray-500">
                        {index + 1}
                      </td>

                      <td className="p-4 font-semibold text-gray-800">
                        {item.name || "N/A"}
                      </td>

                      <td className="p-4">
                        <a
                          href={`mailto:${item.email}`}
                          className="text-blue-600 hover:underline"
                        >
                          {item.email || "N/A"}
                        </a>
                      </td>

                      <td className="p-4">
                        <a
                          href={`tel:${item.phone}`}
                          className="text-gray-700 hover:text-blue-600"
                        >
                          {item.phone || "N/A"}
                        </a>
                      </td>

                      <td className="p-4">
                        <span className="inline-block bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">
                          {item.subject || "N/A"}
                        </span>
                      </td>

                      <td className="p-4 max-w-xs">
                        <p className="text-gray-700 whitespace-normal break-words">
                          {item.message || "N/A"}
                        </p>
                      </td>

                      <td className="p-4 text-sm text-gray-500 whitespace-nowrap">
                        {formatDate(item.created_at)}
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