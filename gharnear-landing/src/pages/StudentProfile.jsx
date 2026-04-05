import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuthHook";
import AppNavbar from "../components/AppNavbar";

export default function StudentProfile() {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    university: user?.university || "",
    program: user?.program || "",
    lookingFor: user?.lookingFor || "",
    budget: user?.budget || "",
    moveInDate: user?.moveInDate || "",
    city: user?.city || "",
    preferences: user?.preferences || "",
  });

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (updateUser) {
      updateUser({
        name: form.name,
        email: form.email,
        phone: form.phone,
        university: form.university,
        program: form.program,
        lookingFor: form.lookingFor,
        budget: form.budget,
        moveInDate: form.moveInDate,
        city: form.city,
        preferences: form.preferences,
      });
    }
    setIsEditing(false);
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 page-enter">
      <AppNavbar />
      
      <div className="max-w-2xl mx-auto px-6 py-8">
        <div className="bg-white rounded-lg shadow-sm border">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#6C63FF] to-[#5a52d5] px-6 py-8 text-white">
            <h1 className="text-3xl font-bold mb-2">My Profile</h1>
            <p className="text-blue-100">Manage your student profile and preferences</p>
          </div>

          {/* Content */}
          <div className="p-6">
            {isEditing ? (
              <form onSubmit={handleSave} className="space-y-6">
                {/* Personal Section */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                      <input
                        type="text"
                        name="city"
                        value={form.city}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Education Section */}
                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Education</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">University</label>
                      <input
                        type="text"
                        name="university"
                        value={form.university}
                        onChange={handleChange}
                        placeholder="e.g., Delhi University"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Program/Course</label>
                      <input
                        type="text"
                        name="program"
                        value={form.program}
                        onChange={handleChange}
                        placeholder="e.g., B.Tech Computer Science"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Housing Preferences Section */}
                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Housing Preferences</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Looking For</label>
                      <select
                        name="lookingFor"
                        value={form.lookingFor}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent"
                      >
                        <option value="">Select room type</option>
                        <option value="Single Room">Single Room</option>
                        <option value="Shared Room">Shared Room</option>
                        <option value="1BHK">1BHK</option>
                        <option value="2BHK">2BHK</option>
                        <option value="PG">PG</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Budget (Monthly)</label>
                      <input
                        type="text"
                        name="budget"
                        value={form.budget}
                        onChange={handleChange}
                        placeholder="e.g., ₹5000 - ₹10000"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Move-in Date</label>
                      <input
                        type="date"
                        name="moveInDate"
                        value={form.moveInDate}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Other Preferences</label>
                      <input
                        type="text"
                        name="preferences"
                        value={form.preferences}
                        onChange={handleChange}
                        placeholder="e.g., WiFi, AC, Kitchen access"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="border-t pt-6 flex gap-3 justify-end">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-[#6C63FF] text-white rounded-lg font-medium hover:bg-[#5a52d5] transition"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                {/* Personal Info View */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Full Name</p>
                      <p className="text-gray-900 font-medium">{form.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Email</p>
                      <p className="text-gray-900 font-medium">{form.email || "Not provided"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Phone</p>
                      <p className="text-gray-900 font-medium">{form.phone || "Not provided"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">City</p>
                      <p className="text-gray-900 font-medium">{form.city || "Not provided"}</p>
                    </div>
                  </div>
                </div>

                {/* Education View */}
                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Education</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">University</p>
                      <p className="text-gray-900 font-medium">{form.university || "Not provided"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Program/Course</p>
                      <p className="text-gray-900 font-medium">{form.program || "Not provided"}</p>
                    </div>
                  </div>
                </div>

                {/* Housing Preferences View */}
                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Housing Preferences</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Room Type</p>
                      <p className="text-gray-900 font-medium">{form.lookingFor || "Not specified"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Budget</p>
                      <p className="text-gray-900 font-medium">{form.budget || "Not specified"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Move-in Date</p>
                      <p className="text-gray-900 font-medium">{form.moveInDate || "Not specified"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Preferences</p>
                      <p className="text-gray-900 font-medium">{form.preferences || "Not specified"}</p>
                    </div>
                  </div>
                </div>

                {/* Edit Button */}
                <div className="border-t pt-6">
                  <button
                    onClick={() => setIsEditing(true)}
                    className="px-6 py-2 bg-[#6C63FF] text-white rounded-lg font-medium hover:bg-[#5a52d5] transition"
                  >
                    Edit Profile
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
