import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuthHook";
import logo from "../assets/gharnear-logo.png";

export default function OwnerSignup() {
  const [userType, setUserType] = useState("owner"); // owner or broker
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });
  const [step, setStep] = useState("details"); // details, otp
  const [otp, setOtp] = useState("");
  const [errors, setErrors] = useState({});
  const { login } = useAuth();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ""))) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!formData.agreeTerms) {
      newErrors.agreeTerms = "You must agree to the terms and conditions";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setStep("otp");
    }
  };

  const handleVerifyOTP = (e) => {
    e.preventDefault();
    if (otp.length === 4) {
      login({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        userType: userType,
      });
      navigate("/owner-verification");
    }
  };

  const handleBackClick = () => {
    setStep("details");
    setOtp("");
  };

  return (
    <div className="min-h-screen bg-white flex overflow-hidden">
      {/* LEFT SIDE - Image and Text */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-900 to-slate-800 text-white flex-col justify-between p-12 relative overflow-hidden form-left-slide">
        {/* Decorative background */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1200 800\"><rect fill=\"%23667eea\" width=\"1200\" height=\"800\"/><path fill=\"%235a67d8\" d=\"M0 400 Q 300 200 600 400 T 1200 400 L 1200 800 L 0 800 Z\"/></svg>')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <div className="relative z-10">
          <img src={logo} alt="GharNear" className="h-12 w-auto mb-20 animate-fade-in" />
        </div>

        <div className="relative z-10">
          <h1 className="text-5xl font-extrabold mb-6 leading-tight stagger-item">
            Start listing properties today.
          </h1>
          <p className="text-lg text-indigo-100 mb-12 leading-relaxed stagger-item">
            Join our growing community of property owners and brokers. Reach verified students instantly and manage everything from one platform.
          </p>

          {/* Benefits */}
          <div className="space-y-4">
            <div className="flex items-start gap-3 stagger-item">
              <div className="w-6 h-6 rounded-full bg-green-400 flex items-center justify-center flex-shrink-0 mt-1">
                <svg className="w-4 h-4 text-slate-900" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-indigo-100">Free property listing - No hidden charges</span>
            </div>
            <div className="flex items-start gap-3 stagger-item">
              <div className="w-6 h-6 rounded-full bg-green-400 flex items-center justify-center flex-shrink-0 mt-1">
                <svg className="w-4 h-4 text-slate-900" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-indigo-100">Verified student tenants only</span>
            </div>
            <div className="flex items-start gap-3 stagger-item">
              <div className="w-6 h-6 rounded-full bg-green-400 flex items-center justify-center flex-shrink-0 mt-1">
                <svg className="w-4 h-4 text-slate-900" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-indigo-100">Easy property management dashboard</span>
            </div>
          </div>

          {/* Trust badges */}
          <div className="flex items-center gap-4 mt-12 pt-8 border-t border-indigo-400/20 stagger-item">
            <div className="flex -space-x-3">
              <div className="w-12 h-12 rounded-full bg-indigo-400 border-4 border-slate-900 flex items-center justify-center text-sm font-bold hover:scale-110 transition-transform duration-300">
                👤
              </div>
              <div className="w-12 h-12 rounded-full bg-indigo-300 border-4 border-slate-900 flex items-center justify-center text-sm font-bold hover:scale-110 transition-transform duration-300">
                👤
              </div>
              <div className="w-12 h-12 rounded-full bg-indigo-200 border-4 border-slate-900 flex items-center justify-center text-sm font-bold hover:scale-110 transition-transform duration-300">
                👤
              </div>
            </div>
            <p className="text-sm text-indigo-100">
              <span className="font-bold text-white">5,000+ Partners</span> trust us
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - Signup Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 md:px-12 py-12 bg-white overflow-y-auto form-right-slide">
        {/* Back button for mobile */}
        <Link
          to="/"
          className="md:hidden mb-8 inline-flex items-center gap-2 text-[#6C63FF] hover:opacity-70 transition-opacity duration-300"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </Link>

        <div className="max-w-md mx-auto w-full form-slide-in">
          {/* Logo for mobile */}
          <img src={logo} alt="GharNear" className="h-10 w-auto mb-8 md:hidden animate-fade-in" />

          <h2 className="text-3xl font-extrabold text-gray-900 mb-2 stagger-item">
            Become a Partner
          </h2>
          <p className="text-gray-600 mb-8 stagger-item">
            Create your account and start listing properties.
          </p>

          {/* User Type Tabs */}
          <div className="flex gap-4 mb-8 bg-gray-100 p-1 rounded-lg stagger-item">
            <button
              type="button"
              onClick={() => setUserType("owner")}
              className={`flex-1 py-2.5 px-4 font-semibold text-sm rounded-md transition-all duration-300 tab-active ${
                userType === "owner"
                  ? "bg-white text-[#6C63FF] shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Owner
            </button>
            <button
              type="button"
              onClick={() => setUserType("broker")}
              className={`flex-1 py-2.5 px-4 font-semibold text-sm rounded-md transition-all duration-300 tab-active ${
                userType === "broker"
                  ? "bg-white text-[#6C63FF] shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Broker
            </button>
          </div>

          {/* Form */}
          {step === "details" ? (
            <form onSubmit={handleSignupSubmit} className="space-y-4">
              {/* Name */}
              <div className="form-slide-in stagger-item">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent transition-all duration-300 input-focus-glow ${
                    errors.name ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1 animate-fade-in">{errors.name}</p>}
              </div>

              {/* Email */}
              <div className="form-slide-in stagger-item" style={{animationDelay: "0.05s"}}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent transition-all duration-300 input-focus-glow ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1 animate-fade-in">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div className="form-slide-in stagger-item" style={{animationDelay: "0.1s"}}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="9876543210"
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent transition-all duration-300 input-focus-glow ${
                    errors.phone ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1 animate-fade-in">{errors.phone}</p>}
              </div>

              {/* Password */}
              <div className="form-slide-in stagger-item" style={{animationDelay: "0.15s"}}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent transition-all duration-300 input-focus-glow ${
                    errors.password ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.password && (
                  <p className="text-red-500 text-xs mt-1 animate-fade-in">{errors.password}</p>
                )}
              </div>

              {/* Confirm Password */}
              <div className="form-slide-in stagger-item" style={{animationDelay: "0.2s"}}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent transition-all duration-300 input-focus-glow ${
                    errors.confirmPassword ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-xs mt-1 animate-fade-in">{errors.confirmPassword}</p>
                )}
              </div>

              {/* Terms & Conditions */}
              <div className="flex items-start gap-3 form-slide-in stagger-item" style={{animationDelay: "0.25s"}}>
                <input
                  type="checkbox"
                  id="agreeTerms"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-[#6C63FF] rounded border-gray-300 mt-1 cursor-pointer"
                />
                <label htmlFor="agreeTerms" className="text-sm text-gray-600 cursor-pointer">
                  I agree to the{" "}
                  <a href="#" className="text-[#6C63FF] hover:underline transition-all">
                    Terms & Conditions
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-[#6C63FF] hover:underline transition-all">
                    Privacy Policy
                  </a>
                </label>
              </div>
              {errors.agreeTerms && (
                <p className="text-red-500 text-xs animate-fade-in">{errors.agreeTerms}</p>
              )}

              <button
                type="submit"
                className="w-full bg-[#6C63FF] hover:bg-[#5a52d5] text-white font-bold py-3 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 button-hover-pulse form-slide-in stagger-item"
                style={{animationDelay: "0.3s"}}
              >
                Create Account
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOTP} className="space-y-6 form-slide-in">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 stagger-item">
                  Enter OTP
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.slice(0, 4))}
                  placeholder="0000"
                  maxLength="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent text-center text-2xl tracking-widest transition-all duration-300 input-focus-glow stagger-item"
                />
                <p className="text-xs text-gray-500 mt-2 stagger-item">
                  We sent an OTP to {formData.email}
                </p>
              </div>

              <div className="flex gap-3 stagger-item">
                <button
                  type="button"
                  onClick={handleBackClick}
                  className="flex-1 border border-gray-300 hover:bg-gray-50 text-gray-700 font-bold py-3 rounded-lg transition-all duration-300 hover:border-gray-400"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={otp.length !== 4}
                  className="flex-1 bg-[#6C63FF] hover:bg-[#5a52d5] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition-all duration-300 button-hover-pulse"
                >
                  Verify OTP
                </button>
              </div>
            </form>
          )}

          {/* Already have account */}
          {step === "details" && (
            <p className="text-center mt-8 text-gray-600 text-sm stagger-item">
              Already have an account?{" "}
              <Link to="/owner-login" className="text-[#6C63FF] hover:underline font-semibold transition-all duration-300">
                Login here
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
