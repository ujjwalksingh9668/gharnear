import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuthHook";
import logo from "../assets/gharnear-logo.png";

export default function OwnerDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [submittedData] = useState(() => {
    const data = localStorage.getItem("ownerVerification");
    if (data) {
      try {
        return JSON.parse(data);
      } catch {
        return null;
      }
    }
    return null;
  });

  const handleSignOut = () => {
    logout();
    navigate("/");
  };

  const steps = [
    { label: "Account Created", status: "done" },
    { label: "Documents Submitted", status: "done" },
    { label: "Under Review", status: "in-progress" },
    { label: "Approved", status: "pending" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* SIDEBAR */}
      <div className={`w-full md:w-64 bg-white border-r border-gray-200 p-6 md:p-8 flex flex-col ${sidebarOpen ? "block" : "hidden md:flex"}`}>
        {/* User Profile */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white text-lg font-bold">
            {user?.name?.charAt(0) || "U"}
          </div>
          <div>
            <p className="font-semibold text-gray-900">{user?.name || "User"}</p>
            <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Owner</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2">
          <NavItem
            icon="📊"
            label="Dashboard"
            active={true}
            onClick={() => { navigate('/owner-dashboard'); setSidebarOpen(false); }}
          />
          <NavItem
            icon="🏠"
            label="Properties"
            onClick={() => { navigate('/owner-dashboard'); setSidebarOpen(false); }}
          />
          <NavItem
            icon="💰"
            label="Payments"
            onClick={() => { navigate('/owner-dashboard'); setSidebarOpen(false); }}
          />
          <NavItem
            icon="👤"
            label="Profile"
            onClick={() => { navigate('/profile'); setSidebarOpen(false); }}
          />
        </nav>

        {/* Footer Links */}
        <div className="space-y-3 border-t border-gray-200 pt-6">
          <NavItem icon="❓" label="Help & Support" />
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors duration-200 text-sm font-medium"
          >
            <span>🚪</span>
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between md:hidden">
          <img src={logo} alt="GharNear" className="h-8 w-auto" />
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-gray-600 hover:text-gray-900"
          >
            ☰
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 md:p-8 overflow-auto">
          {/* Header */}
          <div className="mb-6 flex items-start justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
              <p className="text-gray-600">Manage your property listings and account status</p>
            </div>
            <div className="flex items-center gap-3">
              {/* Simulate Admin Approve button - will be connected to backend */}
            </div>
          </div>

          {user?.verificationStatus === 'approved' ? (
            // Approved dashboard layout
            <>
              <div className="bg-green-50 border border-green-100 rounded-lg p-4 mb-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center">✓</div>
                  <div>
                    <div className="font-semibold">Admin Verified – You can now list your property</div>
                    <div className="text-sm text-gray-700">Your documents have been approved. Start listing your rooms to reach thousands of students in your area today.</div>
                  </div>
                </div>
                <button className="text-sm text-green-700 underline">Dismiss</button>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="bg-white rounded-lg p-4 border">
                  <div className="text-sm text-gray-500">Total Listings</div>
                  <div className="text-2xl font-bold">12 <span className="text-green-500 text-sm">+2 this week</span></div>
                </div>
                <div className="bg-white rounded-lg p-4 border">
                  <div className="text-sm text-gray-500">Active Views</div>
                  <div className="text-2xl font-bold">458 <span className="text-green-500 text-sm">+12% vs last week</span></div>
                </div>
                <div className="bg-white rounded-lg p-4 border">
                  <div className="text-sm text-gray-500">Occupancy Rate</div>
                  <div className="text-2xl font-bold">66% <span className="text-gray-500 text-sm">8 of 12 rooms occupied</span></div>
                </div>
              </div>

              <div className="bg-white rounded-lg border p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold">Property Management</h3>
                  <button className="px-3 py-2 bg-[#6C63FF] text-white rounded">+ Add New Room</button>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  {/* Example property cards - static placeholders */}
                  <div className="border rounded-lg p-3">
                    <div className="h-36 bg-gray-100 rounded mb-3"></div>
                    <div className="font-semibold">Single Room in City</div>
                    <div className="text-sm text-gray-500">₹8,000 /mo • Near Campus</div>
                    <div className="mt-3 flex gap-2">
                      <button className="px-3 py-1 border rounded text-sm">Manage</button>
                      <button className="px-3 py-1 border rounded text-sm">Edit</button>
                    </div>
                  </div>
                  <div className="border rounded-lg p-3">
                    <div className="h-36 bg-gray-100 rounded mb-3"></div>
                    <div className="font-semibold">2BHK Apartment (Shared)</div>
                    <div className="text-sm text-gray-500">₹12,500 /mo • Viman Nagar</div>
                    <div className="mt-3 flex gap-2">
                      <button className="px-3 py-1 border rounded text-sm">Manage</button>
                      <button className="px-3 py-1 border rounded text-sm">Edit</button>
                    </div>
                  </div>
                  <div className="border rounded-lg p-3">
                    <div className="h-36 bg-gray-100 rounded mb-3"></div>
                    <div className="font-semibold">Studio Near FC Road</div>
                    <div className="text-sm text-gray-500">₹6,500 /mo • Shivajinagar</div>
                    <div className="mt-3 flex gap-2">
                      <button className="px-3 py-1 border rounded text-sm">Manage</button>
                      <button className="px-3 py-1 border rounded text-sm">Edit</button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            // Pending/default dashboard (existing)
            <>
              {/* Verification Status Card */}
              <div className="bg-white rounded-lg border border-gray-200 p-6 md:p-8 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 text-xl">
                    📋
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-900 mb-2">
                      Your account is currently under review
                    </h2>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Thanks for joining GharNear! Our team is verifying your submitted documents to ensure a safe community. You will be notified via email once approved.
                    </p>
                    
                    {/* Submitted Info */}
                    {submittedData && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-2">Submitted Information</p>
                        <div className="grid md:grid-cols-2 gap-3 text-sm">
                          <div>
                            <p className="text-gray-500">Full Name</p>
                            <p className="font-medium text-gray-900">{submittedData.fullName}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Email</p>
                            <p className="font-medium text-gray-900">{submittedData.email}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Phone</p>
                            <p className="font-medium text-gray-900">{submittedData.phone}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Address</p>
                            <p className="font-medium text-gray-900">{submittedData.city}, {submittedData.state}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Progress Steps */}
                <div className="mt-8">
                  <div className="flex items-center justify-between gap-2">
                    {steps.map((step, idx) => (
                      <div key={idx} className="flex flex-col items-center flex-1">
                        {/* Circle */}
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm mb-2 transition-all duration-300 ${
                            step.status === "done"
                              ? "bg-green-500 text-white"
                              : step.status === "in-progress"
                              ? "bg-blue-500 text-white"
                              : "bg-gray-200 text-gray-400"
                          }`}
                        >
                          {step.status === "done" ? "✓" : step.status === "in-progress" ? "●" : idx + 1}
                        </div>
                        {/* Label */}
                        <p
                          className={`text-xs font-medium text-center leading-tight ${
                            step.status === "done"
                              ? "text-green-600"
                              : step.status === "in-progress"
                              ? "text-blue-600"
                              : "text-gray-400"
                          }`}
                        >
                          {step.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* My Properties Card */}
              <div className="bg-white rounded-lg border border-gray-200 p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-900">My Properties</h3>
                  <button className="px-4 py-2 bg-gradient-to-r from-[#6C63FF] to-[#5a52d5] text-white rounded-lg text-sm font-medium hover:shadow-lg transition-shadow duration-300">
                    + Add New Room
                  </button>
                </div>

                {/* Empty State */}
                <div className="flex flex-col items-center justify-center py-16">
                  <div className="text-6xl mb-4 opacity-20">🏠</div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    No active listings yet
                  </h4>
                  <p className="text-gray-600 text-sm text-center max-w-md">
                    Your property dashboard is currently empty. Once your account is approved, you'll be able to add rooms, manage tenants, and track payments here.
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors duration-200 text-sm font-medium ${
        active
          ? "bg-blue-50 text-[#6C63FF]"
          : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
      }`}
    >
      <span className="text-lg">{icon}</span>
      <span>{label}</span>
    </button>
  );
}
