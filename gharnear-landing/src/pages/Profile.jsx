import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuthHook";

export default function Profile() {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    streetAddress: "",
    city: "",
    state: "",
    zipCode: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    // update auth user
    if (updateUser) {
      updateUser({
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: {
          street: form.streetAddress,
          city: form.city,
          state: form.state,
          zip: form.zipCode,
        },
      });
    }
    navigate('/owner-dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold mb-4">Your Profile</h1>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Full name</label>
            <input name="name" value={form.name} onChange={handleChange} className="mt-1 block w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input name="email" value={form.email} onChange={handleChange} className="mt-1 block w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Phone</label>
            <input name="phone" value={form.phone} onChange={handleChange} className="mt-1 block w-full border px-3 py-2 rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Street Address</label>
            <input name="streetAddress" value={form.streetAddress} onChange={handleChange} className="mt-1 block w-full border px-3 py-2 rounded" />
          </div>
          <div className="grid md:grid-cols-3 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700">City</label>
              <input name="city" value={form.city} onChange={handleChange} className="mt-1 block w-full border px-3 py-2 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">State</label>
              <input name="state" value={form.state} onChange={handleChange} className="mt-1 block w-full border px-3 py-2 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Zip</label>
              <input name="zipCode" value={form.zipCode} onChange={handleChange} className="mt-1 block w-full border px-3 py-2 rounded" />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4">
            <button type="button" onClick={() => navigate('/owner-dashboard')} className="px-4 py-2 border rounded">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-[#6C63FF] text-white rounded">Save Profile</button>
          </div>
        </form>
      </div>
    </div>
  );
}
