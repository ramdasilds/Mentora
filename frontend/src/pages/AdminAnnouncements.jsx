import { useEffect, useState } from "react";
import api from "../api/axios";

function AdminAnnouncements() {
  const [announcements, setAnnouncements] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    announcement_type: "news",
    discount: "",
    offer_code: "",
    image: null,
    is_active: true,
    start_date: "",
    end_date: "",
  });

  // =========================================================
  // LOAD ANNOUNCEMENTS
  // =========================================================

  const loadAnnouncements = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        "announcements/admin/"
      );

      setAnnouncements(response.data);
    } catch (error) {
      console.error(
        "Announcements Error:",
        error
      );

      setError(
        error.response?.data?.detail ||
          "Failed to load news and offers."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // INITIAL LOAD
  // =========================================================

  useEffect(() => {
    loadAnnouncements();
  }, []);

  // =========================================================
  // FORM CHANGE
  // =========================================================

  const handleChange = (e) => {
    const { name, value, type, checked, files } =
      e.target;

    if (type === "file") {
      setForm({
        ...form,
        [name]: files[0] || null,
      });

      return;
    }

    setForm({
      ...form,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    });
  };

  // =========================================================
  // RESET FORM
  // =========================================================

  const resetForm = () => {
    setForm({
      title: "",
      description: "",
      announcement_type: "news",
      discount: "",
      offer_code: "",
      image: null,
      is_active: true,
      start_date: "",
      end_date: "",
    });

    setEditingId(null);
  };

  // =========================================================
  // SUBMIT
  // =========================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const formData = new FormData();

      formData.append(
        "title",
        form.title
      );

      formData.append(
        "description",
        form.description
      );

      formData.append(
        "announcement_type",
        form.announcement_type
      );

      formData.append(
        "discount",
        form.discount
      );

      formData.append(
        "offer_code",
        form.offer_code
      );

      formData.append(
        "is_active",
        form.is_active
      );

      if (form.image) {
        formData.append(
          "image",
          form.image
        );
      }

      if (form.start_date) {
        formData.append(
          "start_date",
          form.start_date
        );
      }

      if (form.end_date) {
        formData.append(
          "end_date",
          form.end_date
        );
      }

      if (editingId) {
        await api.patch(
          `announcements/admin/${editingId}/`,
          formData,
          {
            headers: {
              "Content-Type":
                "multipart/form-data",
            },
          }
        );

        setSuccess(
          "Announcement updated successfully."
        );
      } else {
        await api.post(
          "announcements/admin/",
          formData,
          {
            headers: {
              "Content-Type":
                "multipart/form-data",
            },
          }
        );

        setSuccess(
          "Announcement created successfully."
        );
      }

      resetForm();
      await loadAnnouncements();
    } catch (error) {
      console.error(
        "Save Announcement Error:",
        error
      );

      console.error(
        "API Response:",
        error.response?.data
      );

      setError(
        error.response?.data?.detail ||
          "Failed to save announcement."
      );
    } finally {
      setSaving(false);
    }
  };

  // =========================================================
  // EDIT
  // =========================================================

  const handleEdit = (announcement) => {
    setEditingId(announcement.id);

    setForm({
      title: announcement.title || "",
      description:
        announcement.description || "",
      announcement_type:
        announcement.announcement_type ||
        "news",
      discount:
        announcement.discount || "",
      offer_code:
        announcement.offer_code || "",
      image: null,
      is_active:
        announcement.is_active,
      start_date:
        announcement.start_date
          ? announcement.start_date.slice(
              0,
              16
            )
          : "",
      end_date:
        announcement.end_date
          ? announcement.end_date.slice(
              0,
              16
            )
          : "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================================================
  // DELETE
  // =========================================================

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this announcement?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");
      setSuccess("");

      await api.delete(
        `announcements/admin/${id}/`
      );

      setSuccess(
        "Announcement deleted successfully."
      );

      await loadAnnouncements();
    } catch (error) {
      console.error(
        "Delete Announcement Error:",
        error
      );

      setError(
        error.response?.data?.detail ||
          "Failed to delete announcement."
      );
    }
  };

  // =========================================================
  // ACTIVE / INACTIVE
  // =========================================================

  const handleToggleStatus = async (
    announcement
  ) => {
    try {
      setError("");
      setSuccess("");

      const formData = new FormData();

      formData.append(
        "is_active",
        !announcement.is_active
      );

      await api.patch(
        `announcements/admin/${announcement.id}/`,
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      setSuccess(
        announcement.is_active
          ? "Announcement deactivated."
          : "Announcement activated."
      );

      await loadAnnouncements();
    } catch (error) {
      console.error(
        "Toggle Status Error:",
        error
      );

      setError(
        error.response?.data?.detail ||
          "Failed to update status."
      );
    }
  };

  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>

          <h2 className="text-lg font-semibold text-gray-800">
            Loading News & Offers...
          </h2>
        </div>
      </div>
    );
  }

  // =========================================================
  // PAGE
  // =========================================================

  return (
    <div className="min-h-screen bg-gray-100 px-3 py-5 sm:px-5 md:px-8 md:py-8">

      <div className="max-w-7xl mx-auto">

        {/* ================================================= */}
        {/* HEADER */}
        {/* ================================================= */}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-7">

          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
              📢 News & Offers
            </h1>

            <p className="text-gray-500 mt-1">
              Manage news, announcements and discount offers
            </p>
          </div>

          <button
            onClick={() => {
              resetForm();

              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
            className="bg-blue-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            ➕ Add New
          </button>

        </div>

        {/* ================================================= */}
        {/* MESSAGES */}
        {/* ================================================= */}

        {error && (
          <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-lg mb-5">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-100 border border-green-300 text-green-700 px-4 py-3 rounded-lg mb-5">
            {success}
          </div>
        )}

        {/* ================================================= */}
        {/* FORM */}
        {/* ================================================= */}

        <div className="bg-white rounded-2xl shadow p-5 sm:p-6 mb-8">

          <h2 className="text-xl font-bold mb-5">
            {editingId
              ? "✏️ Edit News / Offer"
              : "➕ Add News / Offer"}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* TITLE */}

            <div>
              <label className="block font-semibold mb-2">
                Title *
              </label>

              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                placeholder="Example: 20% Off on First Mentorship"
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* DESCRIPTION */}

            <div>
              <label className="block font-semibold mb-2">
                Description *
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                rows="4"
                placeholder="Write announcement details..."
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* TYPE */}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              <div>
                <label className="block font-semibold mb-2">
                  Type
                </label>

                <select
                  name="announcement_type"
                  value={
                    form.announcement_type
                  }
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-3"
                >
                  <option value="news">
                    News
                  </option>

                  <option value="offer">
                    Offer
                  </option>

                  <option value="announcement">
                    Announcement
                  </option>
                </select>
              </div>

              {/* DISCOUNT */}

              <div>
                <label className="block font-semibold mb-2">
                  Discount
                </label>

                <input
                  type="text"
                  name="discount"
                  value={form.discount}
                  onChange={handleChange}
                  placeholder="Example: 20%"
                  className="w-full border rounded-lg px-4 py-3"
                />
              </div>

              {/* OFFER CODE */}

              <div>
                <label className="block font-semibold mb-2">
                  Offer Code
                </label>

                <input
                  type="text"
                  name="offer_code"
                  value={form.offer_code}
                  onChange={handleChange}
                  placeholder="Example: MENTOR20"
                  className="w-full border rounded-lg px-4 py-3"
                />
              </div>

            </div>

            {/* IMAGE */}

            <div>
              <label className="block font-semibold mb-2">
                Image
              </label>

              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-3"
              />

              <p className="text-xs text-gray-500 mt-1">
                Recommended for offer/news banner.
              </p>
            </div>

            {/* DATES */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <div>
                <label className="block font-semibold mb-2">
                  Start Date
                </label>

                <input
                  type="datetime-local"
                  name="start_date"
                  value={form.start_date}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-3"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  End Date
                </label>

                <input
                  type="datetime-local"
                  name="end_date"
                  value={form.end_date}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-3"
                />
              </div>

            </div>

            {/* ACTIVE */}

            <div className="flex items-center gap-3">

              <input
                type="checkbox"
                name="is_active"
                checked={form.is_active}
                onChange={handleChange}
                className="w-5 h-5"
              />

              <label className="font-semibold">
                Active - Show on Home Page
              </label>

            </div>

            {/* BUTTONS */}

            <div className="flex flex-col sm:flex-row gap-3">

              <button
                type="submit"
                disabled={saving}
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 transition"
              >
                {saving
                  ? "Saving..."
                  : editingId
                  ? "💾 Update"
                  : "💾 Publish"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
                >
                  Cancel Edit
                </button>
              )}

            </div>

          </form>

        </div>

        {/* ================================================= */}
        {/* LIST */}
        {/* ================================================= */}

        <div className="bg-white rounded-2xl shadow overflow-hidden">

          <div className="p-5 sm:p-6 border-b">

            <h2 className="text-xl sm:text-2xl font-bold">
              All News & Offers
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              {announcements.length} item
              {announcements.length !== 1
                ? "s"
                : ""}
            </p>

          </div>

          {announcements.length === 0 ? (

            <div className="p-10 text-center text-gray-500">
              <div className="text-5xl mb-4">
                📢
              </div>

              <p>
                No news or offers found.
              </p>
            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[1000px]">

                <thead className="bg-gray-50">

                  <tr>

                    <th className="text-left p-4">
                      Image
                    </th>

                    <th className="text-left p-4">
                      Title
                    </th>

                    <th className="text-left p-4">
                      Type
                    </th>

                    <th className="text-left p-4">
                      Discount
                    </th>

                    <th className="text-left p-4">
                      Code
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

                  {announcements.map(
                    (announcement) => (

                      <tr
                        key={announcement.id}
                        className="border-t hover:bg-gray-50"
                      >

                        {/* IMAGE */}

                        <td className="p-4">

                          {announcement.image ? (

                            <img
                              src={
                                announcement.image
                              }
                              alt={
                                announcement.title
                              }
                              className="w-20 h-14 object-cover rounded-lg border"
                            />

                          ) : (

                            <div className="w-20 h-14 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                              📢
                            </div>

                          )}

                        </td>

                        {/* TITLE */}

                        <td className="p-4">

                          <div className="font-semibold">
                            {announcement.title}
                          </div>

                          <div className="text-sm text-gray-500 max-w-xs truncate">
                            {
                              announcement.description
                            }
                          </div>

                        </td>

                        {/* TYPE */}

                        <td className="p-4">

                          <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">
                            {
                              announcement.announcement_type
                            }
                          </span>

                        </td>

                        {/* DISCOUNT */}

                        <td className="p-4">
                          {announcement.discount ||
                            "—"}
                        </td>

                        {/* CODE */}

                        <td className="p-4">
                          {announcement.offer_code ||
                            "—"}
                        </td>

                        {/* STATUS */}

                        <td className="p-4">

                          <button
                            onClick={() =>
                              handleToggleStatus(
                                announcement
                              )
                            }
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              announcement.is_active
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {announcement.is_active
                              ? "Active"
                              : "Inactive"}
                          </button>

                        </td>

                        {/* ACTION */}

                        <td className="p-4">

                          <div className="flex gap-2">

                            <button
                              onClick={() =>
                                handleEdit(
                                  announcement
                                )
                              }
                              className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700"
                            >
                              ✏️ Edit
                            </button>

                            <button
                              onClick={() =>
                                handleDelete(
                                  announcement.id
                                )
                              }
                              className="bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700"
                            >
                              🗑️ Delete
                            </button>

                          </div>

                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default AdminAnnouncements;