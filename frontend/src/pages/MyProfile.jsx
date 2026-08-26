import { useEffect, useState } from "react";
import api from "../api/axios";

function MyProfile() {
  const [user, setUser] = useState({});
  const [editing, setEditing] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const res = await api.get("accounts/profile/");
      setUser(res.data);

      if (res.data.profile_image) {
        setPreview(res.data.profile_image);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  // Profile image select
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setSelectedImage(file);

    // Image preview
    const imageUrl = URL.createObjectURL(file);
    setPreview(imageUrl);
  };

  // Save profile + image
  const saveProfile = async () => {
    try {
      const formData = new FormData();

      formData.append("first_name", user.first_name || "");
      formData.append("last_name", user.last_name || "");
      formData.append("phone", user.phone || "");
      formData.append("college", user.college || "");
      formData.append("course", user.course || "");
      formData.append("skills", user.skills || "");
      formData.append("about", user.about || "");

      if (selectedImage) {
        formData.append("profile_image", selectedImage);
      }

      const res = await api.put(
        "accounts/profile/",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setUser(res.data);

      if (res.data.profile_image) {
        setPreview(res.data.profile_image);
      }

      setSelectedImage(null);
      setEditing(false);

      alert("Profile Updated Successfully!");

    } catch (err) {
      console.log(err);
      console.log(err.response?.data);

      alert("Profile Update Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Profile Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8">

          <div className="flex flex-col md:flex-row items-center gap-8">

            {/* Profile Image */}
            <div className="text-center">

              <img
                src={
                  preview ||
                  "https://ui-avatars.com/api/?name=Student&background=2563eb&color=fff&size=200"
                }
                alt="Profile"
                className="w-44 h-44 rounded-full object-cover border-4 border-blue-600 shadow-lg"
              />

              {editing && (
                <div className="mt-4">

                  <label className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg inline-block transition">

                    📷 Change Photo

                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/jpg,image/webp"
                      onChange={handleImageChange}
                      className="hidden"
                    />

                  </label>

                </div>
              )}

            </div>

            {/* Basic Info */}
            <div className="flex-1 text-center md:text-left">

              <h1 className="text-4xl font-bold text-gray-800">

                {user.first_name || "Student"}{" "}
                {user.last_name || ""}

              </h1>

              <p className="text-blue-600 text-lg mt-2">
                🎓 {user.role || "Student"}
              </p>

              <p className="text-gray-600 mt-4 max-w-2xl">

                {user.about ||
                  "Welcome to your Mentorazone profile. Manage your personal information and track your learning journey."}

              </p>

            </div>

          </div>

        </div>

        {/* Personal Information */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mt-8">

          <h2 className="text-2xl font-bold mb-6">
            Personal Information
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            {/* First Name */}
            <div>

              <label className="font-semibold">
                First Name
              </label>

              <input
                name="first_name"
                value={user.first_name || ""}
                onChange={handleChange}
                readOnly={!editing}
                className="w-full border p-3 rounded-lg mt-2"
              />

            </div>

            {/* Last Name */}
            <div>

              <label className="font-semibold">
                Last Name
              </label>

              <input
                name="last_name"
                value={user.last_name || ""}
                onChange={handleChange}
                readOnly={!editing}
                className="w-full border p-3 rounded-lg mt-2"
              />

            </div>

            {/* Username */}
            <div>

              <label className="font-semibold">
                Username
              </label>

              <input
                value={user.username || ""}
                readOnly
                className="w-full border p-3 rounded-lg mt-2 bg-gray-100"
              />

            </div>

            {/* Email */}
            <div>

              <label className="font-semibold">
                Email
              </label>

              <input
                value={user.email || ""}
                readOnly
                className="w-full border p-3 rounded-lg mt-2 bg-gray-100"
              />

            </div>

            {/* Phone */}
            <div>

              <label className="font-semibold">
                Phone
              </label>

              <input
                name="phone"
                value={user.phone || ""}
                onChange={handleChange}
                readOnly={!editing}
                className="w-full border p-3 rounded-lg mt-2"
              />

            </div>

            {/* Role */}
            <div>

              <label className="font-semibold">
                Role
              </label>

              <input
                value={user.role || ""}
                readOnly
                className="w-full border p-3 rounded-lg mt-2 bg-gray-100"
              />

            </div>

          </div>

        </div>

        {/* Academic Information */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mt-8">

          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">

            <h2 className="text-2xl font-bold">
              Academic Information
            </h2>

            {!editing ? (

              <button
                onClick={() => setEditing(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
              >
                ✏️ Edit Profile
              </button>

            ) : (

              <button
                onClick={saveProfile}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition"
              >
                💾 Save Changes
              </button>

            )}

          </div>

          <div className="grid md:grid-cols-2 gap-6">

            {/* College */}
            <div>

              <label className="font-semibold">
                College
              </label>

              <input
                name="college"
                value={user.college || ""}
                onChange={handleChange}
                readOnly={!editing}
                placeholder="College or school name"
                className="w-full border p-3 rounded-lg mt-2"
              />

            </div>

            {/* Course */}
            <div>

              <label className="font-semibold">
                Course
              </label>

              <input
                name="course"
                value={user.course || ""}
                onChange={handleChange}
                readOnly={!editing}
                placeholder="BCA"
                className="w-full border p-3 rounded-lg mt-2"
              />

            </div>

            {/* Skills */}
            <div className="md:col-span-2">

              <label className="font-semibold">
                Skills
              </label>

              <input
                name="skills"
                value={user.skills || ""}
                onChange={handleChange}
                readOnly={!editing}
                placeholder="Python, Django, React, MySQL..."
                className="w-full border p-3 rounded-lg mt-2"
              />

            </div>

            {/* About */}
            <div className="md:col-span-2">

              <label className="font-semibold">
                About Me
              </label>

              <textarea
                rows="5"
                name="about"
                value={user.about || ""}
                onChange={handleChange}
                readOnly={!editing}
                placeholder="Write something about yourself..."
                className="w-full border p-3 rounded-lg mt-2"
              />

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default MyProfile;