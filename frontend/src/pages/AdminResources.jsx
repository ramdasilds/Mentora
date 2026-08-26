import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  X,
  FileText,
  ExternalLink,
  Power,
} from "lucide-react";
import api from "../api/axios";

function AdminResources() {
  const [resources, setResources] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Programming",
    resource_type: "Notes",
    link: "",
    file: null,
    is_active: true,
  });

  // ==========================================
  // LOAD RESOURCES
  // ==========================================

  const loadResources = async () => {
    try {
      setLoading(true);

      const response = await api.get(
        "resources/admin/"
      );

      setResources(response.data);

    } catch (error) {
      console.error(
        "Resource loading error:",
        error.response?.data || error
      );

      alert("Unable to load resources.");

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadResources();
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
  // FILE CHANGE
  // ==========================================

  const handleFileChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      file: e.target.files[0] || null,
    }));
  };

  // ==========================================
  // OPEN ADD MODAL
  // ==========================================

  const openAddModal = () => {
    setEditingId(null);

    setFormData({
      title: "",
      description: "",
      category: "Programming",
      resource_type: "Notes",
      link: "",
      file: null,
      is_active: true,
    });

    setShowModal(true);
  };

  // ==========================================
  // OPEN EDIT MODAL
  // ==========================================

  const openEditModal = (resource) => {
    setEditingId(resource.id);

    setFormData({
      title: resource.title || "",
      description: resource.description || "",
      category:
        resource.category || "Programming",
      resource_type:
        resource.resource_type || "Notes",
      link: resource.link || "",
      file: null,
      is_active: resource.is_active,
    });

    setShowModal(true);
  };

  // ==========================================
  // CLOSE MODAL
  // ==========================================

  const closeModal = () => {
    if (saving) return;

    setShowModal(false);
    setEditingId(null);
  };

  // ==========================================
  // SAVE RESOURCE
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert("Please enter resource title.");
      return;
    }

    if (
      !formData.link &&
      !formData.file &&
      !editingId
    ) {
      alert(
        "Please provide either a resource link or upload a file."
      );
      return;
    }

    try {
      setSaving(true);

      const data = new FormData();

      data.append(
        "title",
        formData.title
      );

      data.append(
        "description",
        formData.description
      );

      data.append(
        "category",
        formData.category
      );

      data.append(
        "resource_type",
        formData.resource_type
      );

      data.append(
        "is_active",
        formData.is_active
      );

      if (formData.link) {
        data.append(
          "link",
          formData.link
        );
      }

      if (formData.file) {
        data.append(
          "file",
          formData.file
        );
      }

      // ======================================
      // CREATE
      // ======================================

      if (!editingId) {

        await api.post(
          "resources/admin/",
          data,
          {
            headers: {
              "Content-Type":
                "multipart/form-data",
            },
          }
        );

        alert(
          "Resource added successfully! 🎉"
        );

      }

      // ======================================
      // UPDATE
      // ======================================

      else {

        await api.patch(
          `resources/admin/${editingId}/`,
          data,
          {
            headers: {
              "Content-Type":
                "multipart/form-data",
            },
          }
        );

        alert(
          "Resource updated successfully! ✅"
        );
      }

      setShowModal(false);
      setEditingId(null);

      await loadResources();

    } catch (error) {

      console.error(
        "Save resource error:",
        error.response?.data || error
      );

      const errorData =
        error.response?.data;

      if (
        errorData &&
        typeof errorData === "object"
      ) {

        const message =
          Object.values(errorData)
            .flat()
            .join("\n");

        alert(
          message ||
            "Failed to save resource."
        );

      } else {

        alert(
          "Failed to save resource."
        );
      }

    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // DELETE RESOURCE
  // ==========================================

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this resource?"
    );

    if (!confirmDelete) return;

    try {

      await api.delete(
        `resources/admin/${id}/`
      );

      alert(
        "Resource deleted successfully."
      );

      loadResources();

    } catch (error) {

      console.error(
        "Delete error:",
        error.response?.data || error
      );

      alert(
        "Failed to delete resource."
      );
    }
  };

  // ==========================================
  // TOGGLE ACTIVE
  // ==========================================

  const toggleStatus = async (resource) => {

    try {

      const data = new FormData();

      data.append(
        "is_active",
        !resource.is_active
      );

      await api.patch(
        `resources/admin/${resource.id}/`,
        data,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      loadResources();

    } catch (error) {

      console.error(
        "Status update error:",
        error.response?.data || error
      );

      alert(
        "Unable to change resource status."
      );
    }
  };

  // ==========================================
  // SEARCH
  // ==========================================

  const filteredResources =
    resources.filter((resource) => {

      const text =
        `${resource.title} ${resource.description} ${resource.category}`
          .toLowerCase();

      return text.includes(
        search.toLowerCase()
      );
    });

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="min-h-screen bg-slate-100 p-4 sm:p-6 lg:p-8">

      {/* HEADER */}

      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

          <div>
            <h1 className="text-3xl font-extrabold text-gray-800">
              Resource Management
            </h1>

            <p className="text-gray-500 mt-2">
              Manage learning resources for Mentorazone students.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="
              bg-blue-600
              hover:bg-blue-700
              text-white
              px-5
              py-3
              rounded-xl
              font-semibold
              flex
              items-center
              justify-center
              gap-2
              shadow-md
            "
          >
            <Plus size={20} />
            Add Resource
          </button>

        </div>

        {/* SEARCH */}

        <div className="bg-white rounded-2xl shadow-sm p-4 mb-6">

          <div className="relative">

            <Search
              size={20}
              className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-gray-400
              "
            />

            <input
              type="text"
              placeholder="Search resources..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="
                w-full
                border
                border-gray-200
                rounded-xl
                py-3
                pl-12
                pr-4
                outline-none
                focus:ring-2
                focus:ring-blue-500
              "
            />

          </div>

        </div>

        {/* COUNT */}

        <div className="mb-5">

          <p className="text-gray-500">
            {filteredResources.length} resources found
          </p>

        </div>

        {/* LOADING */}

        {loading ? (

          <div className="bg-white rounded-2xl p-12 text-center shadow">

            <div className="animate-spin w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full mx-auto" />

            <p className="mt-4 text-gray-500">
              Loading resources...
            </p>

          </div>

        ) : filteredResources.length === 0 ? (

          <div className="bg-white rounded-2xl p-12 text-center shadow">

            <FileText
              size={50}
              className="mx-auto text-gray-300"
            />

            <h2 className="text-xl font-bold mt-4">
              No Resources Found
            </h2>

            <p className="text-gray-500 mt-2">
              Add your first learning resource.
            </p>

          </div>

        ) : (

          /* RESOURCE TABLE */

          <div className="bg-white rounded-2xl shadow overflow-hidden">

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-gray-50 border-b">

                  <tr>

                    <th className="text-left px-6 py-4 text-sm font-semibold">
                      Resource
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold">
                      Category
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold">
                      Type
                    </th>

                    <th className="text-left px-6 py-4 text-sm font-semibold">
                      Status
                    </th>

                    <th className="text-right px-6 py-4 text-sm font-semibold">
                      Actions
                    </th>

                  </tr>

                </thead>

                <tbody className="divide-y">

                  {filteredResources.map(
                    (resource) => (

                      <tr
                        key={resource.id}
                        className="hover:bg-gray-50"
                      >

                        <td className="px-6 py-5">

                          <div className="flex items-center gap-3">

                            <div className="w-11 h-11 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                              <FileText size={22} />
                            </div>

                            <div>

                              <p className="font-bold text-gray-800">
                                {resource.title}
                              </p>

                              <p className="text-sm text-gray-500 max-w-md truncate">
                                {resource.description}
                              </p>

                            </div>

                          </div>

                        </td>

                        <td className="px-6 py-5">

                          <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
                            {resource.category}
                          </span>

                        </td>

                        <td className="px-6 py-5">

                          <span className="text-gray-600">
                            {resource.resource_type}
                          </span>

                        </td>

                        <td className="px-6 py-5">

                          <button
                            onClick={() =>
                              toggleStatus(
                                resource
                              )
                            }
                            className={`
                              px-3
                              py-1
                              rounded-full
                              text-sm
                              font-semibold
                              flex
                              items-center
                              gap-1
                              ${
                                resource.is_active
                                  ? "bg-green-100 text-green-700"
                                  : "bg-red-100 text-red-700"
                              }
                            `}
                          >

                            <Power size={14} />

                            {resource.is_active
                              ? "Active"
                              : "Inactive"}

                          </button>

                        </td>

                        <td className="px-6 py-5">

                          <div className="flex justify-end gap-2">

                            {(resource.link ||
                              resource.file) && (

                              <a
                                href={
                                  resource.link ||
                                  resource.file
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
                                title="Open"
                              >
                                <ExternalLink
                                  size={18}
                                />
                              </a>

                            )}

                            <button
                              onClick={() =>
                                openEditModal(
                                  resource
                                )
                              }
                              className="p-2 bg-blue-100 text-blue-600 hover:bg-blue-200 rounded-lg"
                              title="Edit"
                            >
                              <Edit
                                size={18}
                              />
                            </button>

                            <button
                              onClick={() =>
                                handleDelete(
                                  resource.id
                                )
                              }
                              className="p-2 bg-red-100 text-red-600 hover:bg-red-200 rounded-lg"
                              title="Delete"
                            >
                              <Trash2
                                size={18}
                              />
                            </button>

                          </div>

                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

            </div>

          </div>

        )}

      </div>

      {/* ==========================================
          ADD / EDIT MODAL
      ========================================== */}

      {showModal && (

        <div className="
          fixed
          inset-0
          z-50
          bg-black/50
          flex
          items-center
          justify-center
          p-4
        ">

          <div className="
            bg-white
            rounded-2xl
            shadow-2xl
            w-full
            max-w-2xl
            max-h-[92vh]
            overflow-y-auto
          ">

            {/* MODAL HEADER */}

            <div className="flex items-center justify-between p-6 border-b">

              <div>

                <h2 className="text-2xl font-bold text-gray-800">
                  {editingId
                    ? "Edit Resource"
                    : "Add Resource"}
                </h2>

                <p className="text-gray-500 text-sm mt-1">
                  Add useful learning material for students.
                </p>

              </div>

              <button
                onClick={closeModal}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={22} />
              </button>

            </div>

            {/* FORM */}

            <form
              onSubmit={handleSubmit}
              className="p-6 space-y-5"
            >

              {/* TITLE */}

              <div>

                <label className="block font-semibold text-gray-700 mb-2">
                  Resource Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Python Programming"
                  className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />

              </div>

              {/* DESCRIPTION */}

              <div>

                <label className="block font-semibold text-gray-700 mb-2">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe this resource..."
                  rows="4"
                  className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />

              </div>

              {/* CATEGORY + TYPE */}

              <div className="grid md:grid-cols-2 gap-4">

                <div>

                  <label className="block font-semibold text-gray-700 mb-2">
                    Category
                  </label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  >

                    <option value="Programming">
                      Programming
                    </option>

                    <option value="Web Development">
                      Web Development
                    </option>

                    <option value="Database">
                      Database
                    </option>

                    <option value="Tools">
                      Tools
                    </option>

                    <option value="Interview">
                      Interview
                    </option>

                    <option value="Career">
                      Career
                    </option>

                    <option value="Other">
                      Other
                    </option>

                  </select>

                </div>

                <div>

                  <label className="block font-semibold text-gray-700 mb-2">
                    Resource Type
                  </label>

                  <select
                    name="resource_type"
                    value={formData.resource_type}
                    onChange={handleChange}
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  >

                    <option value="Notes">
                      Notes
                    </option>

                    <option value="Documentation">
                      Documentation
                    </option>

                    <option value="Guide">
                      Guide
                    </option>

                    <option value="Tutorial">
                      Tutorial
                    </option>

                    <option value="Learning">
                      Learning
                    </option>

                    <option value="Video">
                      Video
                    </option>

                    <option value="PDF">
                      PDF
                    </option>

                    <option value="Other">
                      Other
                    </option>

                  </select>

                </div>

              </div>

              {/* LINK */}

              <div>

                <label className="block font-semibold text-gray-700 mb-2">
                  Resource Link
                </label>

                <input
                  type="url"
                  name="link"
                  value={formData.link}
                  onChange={handleChange}
                  placeholder="https://example.com"
                  className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>

              {/* FILE */}

              <div>

                <label className="block font-semibold text-gray-700 mb-2">
                  Upload File / PDF
                </label>

                <input
                  type="file"
                  onChange={handleFileChange}
                  accept=".pdf,.doc,.docx,.ppt,.pptx,.zip,.txt"
                  className="w-full border rounded-xl px-4 py-3 text-sm"
                />

                <p className="text-xs text-gray-400 mt-2">
                  You can provide a link, upload a file, or both.
                </p>

              </div>

              {/* ACTIVE */}

              <label className="flex items-center gap-3 cursor-pointer">

                <input
                  type="checkbox"
                  name="is_active"
                  checked={formData.is_active}
                  onChange={handleChange}
                  className="w-5 h-5 accent-blue-600"
                />

                <span className="font-semibold text-gray-700">
                  Resource is active
                </span>

              </label>

              {/* BUTTONS */}

              <div className="flex flex-col sm:flex-row gap-3 pt-3">

                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 border border-gray-300 py-3 rounded-xl font-semibold hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="
                    flex-1
                    bg-blue-600
                    hover:bg-blue-700
                    text-white
                    py-3
                    rounded-xl
                    font-semibold
                    disabled:bg-gray-400
                  "
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Resource"
                    : "Add Resource"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default AdminResources;