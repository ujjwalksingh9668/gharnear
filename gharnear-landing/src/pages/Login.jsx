import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/useAuthHook";
import logo from "../assets/gharnear-logo.png";

export default function Login() {
  const [mobileNumber, setMobileNumber] = useState("");
  const [keepSignedIn, setKeepSignedIn] = useState(false);
  const [step, setStep] = useState("mobile"); // mobile, otp
  const [otp, setOtp] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleGetOTP = (e) => {
    e.preventDefault();
    if (mobileNumber.length === 10) {
      setStep("otp");
    }
  };

  const handleVerifyOTP = (e) => {
    e.preventDefault();
    if (otp.length === 4) {
      login({ name: "Student", phone: mobileNumber }, { persist: keepSignedIn ? "local" : "session" });
      // Get 'from' from URL query params or use location.state
      const fromUrl = new URLSearchParams(window.location.search).get("from");
      // If coming from landing page (/), stay there; from room detail, go to search; otherwise default to search
      const from = fromUrl || location.state?.from?.pathname || "/search";
      navigate(from === "/" ? "/" : from);
    }
  };

  const handleGoogleLogin = () => {
    login({ name: "Student", email: "student@gmail.com" }, { persist: keepSignedIn ? "local" : "session" });
    const fromUrl = new URLSearchParams(window.location.search).get("from");
    const from = fromUrl || location.state?.from?.pathname || "/search";
    navigate(from === "/" ? "/" : from);
  };

  const handleGithubLogin = () => {
    login({ name: "Student", email: "student@github.com" }, { persist: keepSignedIn ? "local" : "session" });
    const fromUrl = new URLSearchParams(window.location.search).get("from");
    const from = fromUrl || location.state?.from?.pathname || "/search";
    navigate(from === "/" ? "/" : from);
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
                <span className="text-sm font-semibold">Student Exclusive</span>
              </div>

              {/* Heading */}
              <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900 animate-fade-in-up">
                Find your perfect <span className="text-[#6C63FF]">home away from home.</span>
              </h1>

              {/* Description */}
              <p className="text-gray-600 text-lg mb-8 leading-relaxed animate-fade-in">
                Join thousands of students discovering verified, affordable, and safe rooms near campus. No brokerage, full transparency.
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
                    <h3 className="font-semibold text-gray-900">Verified Owners</h3>
                    <p className="text-sm text-gray-600">100% verified identities for your safety.</p>
                  </div>
                </div>

                <div className="feature-box flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-blue-100 transition-transform duration-300 hover:scale-110">
                      <span className="text-blue-600 font-bold">📶</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Student Amenities</h3>
                    <p className="text-sm text-gray-600">WiFi, laundry, and meals earned.</p>
                  </div>
                </div>
              </div>

              {/* Social Proof */}
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>👥👥👥</span>
                <span className="font-semibold">Trusted by 10k+ students</span>
              </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-10 animate-slide-in-right card-hover">
              {/* Gradient Line */}
              <div className="h-1 w-16 bg-gradient-to-r from-[#6C63FF] to-pink-500 rounded-full mb-8 animate-pulse-glow"></div>

              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2 animate-fade-in-up">
                Welcome Back!
              </h2>
              <p className="text-gray-600 mb-6 animate-fade-in">
                Enter your details to find your next room.
              </p>

              <form onSubmit={step === "mobile" ? handleGetOTP : handleVerifyOTP}>
                {step === "mobile" ? (
                  <>
                    {/* Mobile Number Input */}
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
                          placeholder="98765 43210"
                          value={mobileNumber}
                          onChange={(e) => setMobileNumber(e.target.value.slice(0, 10))}
                          maxLength="10"
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent"
                        />
                      </div>
                    </div>

                    {/* Keep Signed In */}
                    <div className="flex items-center gap-2 mb-6">
                      <input
                        type="checkbox"
                        id="keepSigned"
                        checked={keepSignedIn}
                        onChange={(e) => setKeepSignedIn(e.target.checked)}
                        className="w-4 h-4 text-[#6C63FF] border-gray-300 rounded focus:ring-2 focus:ring-[#6C63FF]"
                      />
                      <label htmlFor="keepSigned" className="text-sm text-gray-600">
                        Keep me signed in
                      </label>
                      <a href="#" className="text-sm text-[#6C63FF] hover:underline ml-auto">
                        Use Email instead?
                      </a>
                    </div>

                    {/* Get OTP Button */}
                    <button
                      type="submit"
                      disabled={mobileNumber.length !== 10}
                      className="w-full btn-primary bg-[#6C63FF] hover:bg-[#5a52d5] disabled:bg-gray-300 text-white py-3 rounded-lg font-semibold transition-all duration-300 mb-6 hover:shadow-lg active:scale-95"
                    >
                      Get OTP
                    </button>
                  </>
                ) : (
                  <>
                    {/* OTP Input */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Enter OTP sent to {mobileNumber}
                      </label>
                      <input
                        type="text"
                        placeholder="0000"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.slice(0, 4))}
                        maxLength="4"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent text-center text-2xl tracking-widest"
                      />
                    </div>

                    {/* Verify OTP Button */}
                    <button
                      type="submit"
                      disabled={otp.length !== 4}
                      className="w-full btn-primary bg-[#6C63FF] hover:bg-[#5a52d5] disabled:bg-gray-300 text-white py-3 rounded-lg font-semibold transition-all duration-300 mb-6 hover:shadow-lg active:scale-95"
                    >
                      Verify OTP
                    </button>

                    {/* Back Button */}
                    <button
                      type="button"
                      onClick={() => setStep("mobile")}
                      className="w-full text-[#6C63FF] py-2 text-sm hover:underline transition-all duration-300"
                    >
                      Change Mobile Number
                    </button>
                  </>
                )}

                {/* Divider */}
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">OR CONTINUE WITH</span>
                  </div>
                </div>

                {/* Social Login */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <button
                    type="button"
                    onClick={handleGoogleLogin}
                    className="flex items-center justify-center gap-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-300 hover:shadow-md hover:border-[#6C63FF]"
                  >
                    <span className="text-xl">🔵</span>
                    <span className="text-sm font-medium text-gray-700">Google</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleGithubLogin}
                    className="flex items-center justify-center gap-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-300 hover:shadow-md hover:border-[#6C63FF]"
                  >
                    <span className="text-xl">⚫</span>
                    <span className="text-sm font-medium text-gray-700">Github</span>
                  </button>
                </div>

                {/* Terms */}
                <p className="text-xs text-gray-600 text-center">
                  By continuing, you agree to GharNear's <a href="#" className="text-[#6C63FF] hover:underline">Terms of Service</a> and <a href="#" className="text-[#6C63FF] hover:underline">Privacy Policy</a>
                </p>
              </form>

              {/* Sign Up Link */}
              <div className="mt-6 pt-6 border-t border-gray-200 text-center">
                <p className="text-sm text-gray-600">
                  New to GharNear? <Link to="/signup" className="text-[#6C63FF] hover:underline font-semibold">Create an account</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
