import { useEffect, useState } from "react";
import api from "../api/axios";

function AdminServices() {
  const [services, setServices] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [editingService, setEditingService] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "academic",
    description: "",
    price: "",
    duration: "",
    is_active: true,
  });

  // ==========================================
  // LOAD SERVICES
  // ==========================================

  const loadServices = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("services/admin/");

      console.log("Admin Services API:", response.data);

      setServices(response.data);
    } catch (error) {
      console.error("Services Error:", error);

      setError(
        error.response?.data?.detail ||
          "Unable to load services."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  // ==========================================
  // INPUT CHANGE
  // ==========================================

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };

  // ==========================================
  // OPEN ADD MODAL
  // ==========================================

  const handleAdd = () => {
    setEditingService(null);

    setFormData({
      name: "",
      category: "academic",
      description: "",
      price: "",
      duration: "",
      is_active: true,
    });

    setShowModal(true);
  };

  // ==========================================
  // OPEN EDIT MODAL
  // ==========================================

  const handleEdit = (service) => {
    setEditingService(service);

    setFormData({
      name: service.name || "",
      category:
        service.category || "academic",
      description:
        service.description || "",
      price: service.price || "",
      duration: service.duration || "",
      is_active:
        service.is_active !== false,
    });

    setShowModal(true);
  };

  // ==========================================
  // SAVE SERVICE
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Please enter service name.");
      return;
    }

    if (!formData.price) {
      alert("Please enter service price.");
      return;
    }

    if (!formData.duration) {
      alert("Please enter service duration.");
      return;
    }

    try {
      setSaving(true);

      const data = {
        name: formData.name,
        category: formData.category,
        description: formData.description,
        price: Number(formData.price),
        duration: Number(formData.duration),
        is_active: formData.is_active,
      };

      if (editingService) {
        // UPDATE

        const response = await api.put(
          `services/admin/${editingService.id}/`,
          data
        );

        setServices((prev) =>
          prev.map((service) =>
            service.id === editingService.id
              ? response.data
              : service
          )
        );

        alert(
          "Service updated successfully."
        );
      } else {
        // CREATE

        const response = await api.post(
          "services/admin/",
          data
        );

        setServices((prev) => [
          response.data,
          ...prev,
        ]);

        alert(
          "Service created successfully."
        );
      }

      setShowModal(false);
    } catch (error) {
      console.error(
        "Save Service Error:",
        error
      );

      console.log(
        error.response?.data
      );

      alert(
        error.response?.data?.detail ||
          "Failed to save service."
      );
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // DELETE SERVICE
  // ==========================================

  const deleteService = async (serviceId) => {
    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this service?"
      );

    if (!confirmDelete) return;

    try {
      await api.delete(
        `services/admin/${serviceId}/`
      );

      setServices((prev) =>
        prev.filter(
          (service) =>
            service.id !== serviceId
        )
      );

      alert(
        "Service deleted successfully."
      );
    } catch (error) {
      console.error(
        "Delete Service Error:",
        error
      );

      alert(
        error.response?.data?.detail ||
          "Failed to delete service."
      );
    }
  };

  // ==========================================
  // FILTER
  // ==========================================

  const filteredServices =
    services.filter((service) => {
      const searchText =
        search.toLowerCase();

      return (
        service.name
          ?.toLowerCase()
          .includes(searchText) ||
        service.category
          ?.toLowerCase()
          .includes(searchText) ||
        service.description
          ?.toLowerCase()
          .includes(searchText)
      );
    });

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">

        <div className="text-center">

          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>

          <h2 className="text-xl font-semibold">
            Loading Services...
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

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        <div>

          <h1 className="text-3xl font-bold">
            Service Management
          </h1>

          <p className="text-gray-500 mt-1">
            Create and manage platform services
          </p>

        </div>

        <button
          onClick={handleAdd}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
        >
          + Add Service
        </button>

      </div>

      {/* ==========================================
          ERROR
      ========================================== */}

      {error && (
        <div className="bg-red-100 border border-red-200 text-red-700 p-4 rounded-lg mb-6 flex justify-between items-center">

          <span>{error}</span>

          <button
            onClick={loadServices}
            className="bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Retry
          </button>

        </div>
      )}

      {/* ==========================================
          STATS
      ========================================== */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">

        <div className="bg-white rounded-xl shadow p-5">

          <p className="text-gray-500">
            Total Services
          </p>

          <p className="text-3xl font-bold text-blue-600 mt-2">
            {services.length}
          </p>

        </div>

        <div className="bg-white rounded-xl shadow p-5">

          <p className="text-gray-500">
            Active Services
          </p>

          <p className="text-3xl font-bold text-green-600 mt-2">
            {
              services.filter(
                (service) =>
                  service.is_active
              ).length
            }
          </p>

        </div>

        <div className="bg-white rounded-xl shadow p-5">

          <p className="text-gray-500">
            Inactive Services
          </p>

          <p className="text-3xl font-bold text-red-600 mt-2">
            {
              services.filter(
                (service) =>
                  !service.is_active
              ).length
            }
          </p>

        </div>

      </div>

      {/* ==========================================
          SEARCH
      ========================================== */}

      <div className="bg-white rounded-xl shadow p-5 mb-6">

        <input
          type="text"
          placeholder="Search service by name, category or description..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

      </div>

      {/* ==========================================
          SERVICES TABLE
      ========================================== */}

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-50">

              <tr>

                <th className="text-left p-4">
                  Service
                </th>

                <th className="text-left p-4">
                  Category
                </th>

                <th className="text-left p-4">
                  Price
                </th>

                <th className="text-left p-4">
                  Duration
                </th>

                <th className="text-left p-4">
                  Status
                </th>

                <th className="text-left p-4">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {filteredServices.length ===
              0 ? (

                <tr>

                  <td
                    colSpan="6"
                    className="text-center p-10 text-gray-500"
                  >
                    {search
                      ? "No services found."
                      : "No services available."}
                  </td>

                </tr>

              ) : (

                filteredServices.map(
                  (service) => (

                    <tr
                      key={service.id}
                      className="border-t hover:bg-gray-50"
                    >

                      {/* SERVICE */}

                      <td className="p-4">

                        <p className="font-semibold">
                          {service.name}
                        </p>

                        <p className="text-sm text-gray-500 mt-1 max-w-md">
                          {service.description ||
                            "No description"}
                        </p>

                      </td>

                      {/* CATEGORY */}

                      <td className="p-4">

                        <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm capitalize">
                          {service.category}
                        </span>

                      </td>

                      {/* PRICE */}

                      <td className="p-4">

                        <span className="font-bold text-green-600">
                          ₹{service.price}
                        </span>

                      </td>

                      {/* DURATION */}

                      <td className="p-4">

                        {service.duration} minutes

                      </td>

                      {/* STATUS */}

                      <td className="p-4">

                        {service.is_active ? (

                          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                            ✓ Active
                          </span>

                        ) : (

                          <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
                            ✕ Inactive
                          </span>

                        )}

                      </td>

                      {/* ACTIONS */}

                      <td className="p-4">

                        <div className="flex gap-2">

                          <button
                            onClick={() =>
                              handleEdit(
                                service
                              )
                            }
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() =>
                              deleteService(
                                service.id
                              )
                            }
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                          >
                            Delete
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

      {/* ==========================================
          ADD / EDIT MODAL
      ========================================== */}

      {showModal && (

        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">

          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">

            {/* MODAL HEADER */}

            <div className="flex justify-between items-center p-6 border-b">

              <div>

                <h2 className="text-2xl font-bold">

                  {editingService
                    ? "Edit Service"
                    : "Add New Service"}

                </h2>

                <p className="text-gray-500 text-sm mt-1">
                  Fill service details below
                </p>

              </div>

              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="text-gray-500 hover:text-gray-800 text-2xl"
              >
                ✕
              </button>

            </div>

            {/* FORM */}

            <form
              onSubmit={handleSubmit}
              className="p-6"
            >

              {/* NAME */}

              <label className="block font-semibold mb-2">
                Service Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Example: Career Guidance"
                className="w-full border rounded-lg p-3 mb-5"
                required
              />

              {/* CATEGORY */}

              <label className="block font-semibold mb-2">
                Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 mb-5"
              >

                <option value="academic">
                  Academic
                </option>

                <option value="career">
                  Career
                </option>

                <option value="technical">
                  Technical
                </option>

                <option value="personal">
                  Personal
                </option>

              </select>

              {/* DESCRIPTION */}

              <label className="block font-semibold mb-2">
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                placeholder="Describe this service..."
                className="w-full border rounded-lg p-3 mb-5"
              />

              {/* PRICE + DURATION */}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>

                  <label className="block font-semibold mb-2">
                    Price (₹)
                  </label>

                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    placeholder="499"
                    className="w-full border rounded-lg p-3"
                    required
                  />

                </div>

                <div>

                  <label className="block font-semibold mb-2">
                    Duration (Minutes)
                  </label>

                  <input
                    type="number"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    min="1"
                    placeholder="60"
                    className="w-full border rounded-lg p-3"
                    required
                  />

                </div>

              </div>

              {/* ACTIVE */}

              <div className="flex items-center gap-3 mt-6">

                <input
                  type="checkbox"
                  name="is_active"
                  checked={
                    formData.is_active
                  }
                  onChange={handleChange}
                  className="w-5 h-5"
                />

                <label className="font-semibold">
                  Service is Active
                </label>

              </div>

              {/* BUTTONS */}

              <div className="flex gap-3 mt-8">

                <button
                  type="button"
                  onClick={() =>
                    setShowModal(false)
                  }
                  className="flex-1 border border-gray-300 py-3 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold"
                >
                  {saving
                    ? "Saving..."
                    : editingService
                    ? "Update Service"
                    : "Create Service"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default AdminServices;