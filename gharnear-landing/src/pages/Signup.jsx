import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuthHook";
import logo from "../assets/gharnear-logo.png";

export default function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobileNumber: "",
    password: "",
    confirmPassword: "",
  });
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "mobileNumber") {
      setFormData({ ...formData, [name]: value.slice(0, 10) });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.email || !formData.mobileNumber || !formData.password || !formData.confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setPasswordError("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      return;
    }

    if (!agreeTerms) {
      alert("Please agree to terms and conditions");
      return;
    }

    // Signup successful
    login({ name: formData.name, email: formData.email, phone: formData.mobileNumber });
    navigate("/search");
  };

  const handleGoogleSignup = () => {
    login({ name: "Student", email: "student@gmail.com" });
    navigate("/search");
  };

  const handleGithubSignup = () => {
    login({ name: "Student", email: "student@github.com" });
    navigate("/search");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 page-enter">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur border-b border-gray-200 navbar-slide">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity duration-300">
            <img
              src={logo}
              alt="GharNear Logo"
              className="h-10 w-auto"
            />
          </Link>
          <div className="hidden md:flex gap-8 text-sm text-gray-600">
            <Link to="/search" className="hover:text-[#6C63FF] cursor-pointer transition-colors duration-300">Find a Room</Link>
            <Link to="/owner-benefits" className="hover:text-[#6C63FF] cursor-pointer transition-colors duration-300">Partner with Us</Link>
            <Link to="/owner-login" className="hover:text-[#6C63FF] cursor-pointer transition-colors duration-300">Are you an Owner?</Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
        <div className="max-w-6xl w-full mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Hero */}
            <div className="text-left animate-slide-in-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6 animate-bounce-soft">
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                <span className="text-sm font-semibold">Join 10k+ Students</span>
              </div>

              {/* Heading */}
              <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900 animate-fade-in-up">
                Start your <span className="text-[#6C63FF]">room hunting</span> today.
              </h1>

              {/* Description */}
              <p className="text-gray-600 text-lg mb-8 leading-relaxed animate-fade-in">
                Create an account and discover verified, affordable rooms near your campus. Get instant notifications for new listings.
              </p>

              {/* Features */}
              <div className="space-y-4 mb-8">
                <div className="feature-box flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-green-100 transition-transform duration-300 hover:scale-110">
                      <span className="text-green-600 font-bold">✓</span>
                    </div>
                  </div>
                  <div className="transition-all duration-300">
                    <h3 className="font-semibold text-gray-900">Save Your Favorites</h3>
                    <p className="text-sm text-gray-600">Bookmark rooms and get alerts when prices change.</p>
                  </div>
                </div>

                <div className="feature-box flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-blue-100 transition-transform duration-300 hover:scale-110">
                      <span className="text-blue-600 font-bold">🔔</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Smart Notifications</h3>
                    <p className="text-sm text-gray-600">Get notified about new listings matching your preferences.</p>
                  </div>
                </div>

                <div className="feature-box flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-purple-100 transition-transform duration-300 hover:scale-110">
                      <span className="text-purple-600 font-bold">💬</span>
                    </div>
                  </div>
                  <div className="transition-all duration-300">
                    <h3 className="font-semibold text-gray-900">Direct Messaging</h3>
                    <p className="text-sm text-gray-600">Chat with owners and ask questions directly.</p>
                  </div>
                </div>
              </div>

              {/* Social Proof */}
              <div className="flex items-center gap-2 text-sm text-gray-600 animate-bounce-soft">
                <span>⭐⭐⭐⭐⭐</span>
                <span className="font-semibold">4.8/5 from 500+ reviews</span>
              </div>
            </div>

            {/* Right Side - Signup Form */}
            <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-10 animate-slide-in-right card-hover">
              {/* Gradient Line */}
              <div className="h-1 w-16 bg-gradient-to-r from-[#6C63FF] to-pink-500 rounded-full mb-8 animate-pulse-glow"></div>

              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2 animate-fade-in-up">
                Create Account
              </h2>
              <p className="text-gray-600 mb-6 animate-fade-in">
                Join thousands finding their perfect room.
              </p>

              <form onSubmit={handleSignup}>
                {/* Full Name */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    className="input-focus w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent transition-all duration-300"
                  />
                </div>

                {/* Email */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent"
                  />
                </div>

                {/* Mobile Number */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mobile Number
                  </label>
                  <div className="flex gap-2">
                    <div className="flex items-center px-3 bg-gray-100 rounded-lg border border-gray-300">
                      <span className="text-gray-600 text-sm">🇮🇳 +91</span>
                    </div>
                    <input
                      type="tel"
                      name="mobileNumber"
                      placeholder="98765 43210"
                      value={formData.mobileNumber}
                      onChange={handleChange}
                      maxLength="10"
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    placeholder="At least 6 characters"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent"
                  />
                  <p className="text-xs text-gray-500 mt-1">Must be at least 6 characters</p>
                </div>

                {/* Confirm Password */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Re-enter your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent"
                  />
                  {passwordError && <p className="text-xs text-red-500 mt-1">{passwordError}</p>}
                </div>

                {/* Terms & Conditions */}
                <div className="flex items-start gap-2 mb-6">
                  <input
                    type="checkbox"
                    id="agreeTerms"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="w-4 h-4 text-[#6C63FF] border-gray-300 rounded focus:ring-2 focus:ring-[#6C63FF] mt-1"
                  />
                  <label htmlFor="agreeTerms" className="text-sm text-gray-600">
                    I agree to GharNear's <a href="#" className="text-[#6C63FF] hover:underline">Terms of Service</a> and <a href="#" className="text-[#6C63FF] hover:underline">Privacy Policy</a>
                  </label>
                </div>

                {/* Sign Up Button */}
                <button
                  type="submit"
                  className="w-full btn-primary bg-[#6C63FF] hover:bg-[#5a52d5] text-white py-3 rounded-lg font-semibold transition-all duration-300 mb-6 hover:shadow-lg active:scale-95"
                >
                  Create Account
                </button>

                {/* Divider */}
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">OR SIGNUP WITH</span>
                  </div>
                </div>

                {/* Social Signup */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <button
                    type="button"
                    onClick={handleGoogleSignup}
                    className="flex items-center justify-center gap-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-300 hover:shadow-md hover:border-[#6C63FF]"
                  >
                    <span className="text-xl">🔵</span>
                    <span className="text-sm font-medium text-gray-700">Google</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleGithubSignup}
                    className="flex items-center justify-center gap-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-300 hover:shadow-md hover:border-[#6C63FF]"
                  >
                    <span className="text-xl">⚫</span>
                    <span className="text-sm font-medium text-gray-700">Github</span>
                  </button>
                </div>

                {/* Login Link */}
                <p className="text-sm text-gray-600 text-center">
                  Already have an account? <Link to="/login" className="text-[#6C63FF] hover:underline font-semibold transition-colors duration-300">Login here</Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
