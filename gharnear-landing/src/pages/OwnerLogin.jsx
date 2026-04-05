import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuthHook";
import logo from "../assets/gharnear-logo.png";

export default function OwnerLogin() {
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [userType, setUserType] = useState("owner"); // owner or broker
  const [keepSignedIn, setKeepSignedIn] = useState(false);
  const [step, setStep] = useState("email"); // email, otp
  const [otp, setOtp] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleGetOTP = (e) => {
    e.preventDefault();
    if (emailOrPhone.trim()) {
      setStep("otp");
    }
  };

  const handleVerifyOTP = (e) => {
    e.preventDefault();
    if (otp.length === 4) {
      login({ 
        name: userType === "owner" ? "Owner" : "Broker", 
        email: emailOrPhone,
        userType: userType
      });
      navigate("/owner-verification");
    }
  };

  const handleGoogleLogin = () => {
    login({ 
      name: userType === "owner" ? "Owner" : "Broker", 
      email: "owner@gmail.com",
      userType: userType
    });
    navigate("/owner-verification");
  };

  const handleBackClick = () => {
    setStep("email");
    setOtp("");
  };

  return (
    <div className="min-h-screen bg-white flex overflow-hidden">
      {/* LEFT SIDE - Image and Text */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-900 to-slate-800 text-white flex-col justify-between p-12 relative overflow-hidden form-left-slide">
        {/* Decorative background image */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1200 800\"><rect fill=\"%23667eea\" width=\"1200\" height=\"800\"/><path fill=\"%235a67d8\" d=\"M0 400 Q 300 200 600 400 T 1200 400 L 1200 800 L 0 800 Z\"/></svg>')",
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        />
        
        <div className="relative z-10">
          <img src={logo} alt="GharNear" className="h-12 w-auto mb-20 animate-fade-in" />
        </div>

        <div className="relative z-10">
          <h1 className="text-5xl font-extrabold mb-6 leading-tight stagger-item">
            Manage your properties with ease.
          </h1>
          <p className="text-lg text-indigo-100 mb-12 leading-relaxed stagger-item">
            Join thousands of property owners and brokers who trust GharNear to find reliable student tenants.
          </p>

          {/* Trust badges */}
          <div className="flex items-center gap-4 stagger-item">
            <div className="flex -space-x-3">
              <div className="w-12 h-12 rounded-full bg-indigo-400 border-4 border-slate-900 flex items-center justify-center text-sm font-bold hover:scale-110 transition-transform duration-300">👤</div>
              <div className="w-12 h-12 rounded-full bg-indigo-300 border-4 border-slate-900 flex items-center justify-center text-sm font-bold hover:scale-110 transition-transform duration-300">👤</div>
              <div className="w-12 h-12 rounded-full bg-indigo-200 border-4 border-slate-900 flex items-center justify-center text-sm font-bold hover:scale-110 transition-transform duration-300">👤</div>
            </div>
            <p className="text-sm text-indigo-100">
              <span className="font-bold text-white">Trusted by 5,000+ Partners</span>
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - Login Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 md:px-12 py-12 bg-white form-right-slide">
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
            Partner Login
          </h2>
          <p className="text-gray-600 mb-8 stagger-item">
            Connect with student tenants. Manage efficiently.
          </p>

          {/* User Type Tabs */}
          <div className="flex gap-4 mb-8 bg-gray-100 p-1 rounded-lg stagger-item">
            <button
              type="button"
              onClick={() => {
                setUserType("owner");
                setStep("email");
              }}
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
              onClick={() => {
                setUserType("broker");
                setStep("email");
              }}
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
          {step === "email" ? (
            <form onSubmit={handleGetOTP} className="space-y-6 stagger-item">
              <div className="form-slide-in">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email or Phone Number
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    value={emailOrPhone}
                    onChange={(e) => setEmailOrPhone(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6C63FF] focus:border-transparent transition-all duration-300 input-focus-glow"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 form-slide-in stagger-item" style={{animationDelay: "0.1s"}}>
                <input
                  type="checkbox"
                  id="remember"
                  checked={keepSignedIn}
                  onChange={(e) => setKeepSignedIn(e.target.checked)}
                  className="w-4 h-4 text-[#6C63FF] rounded border-gray-300 cursor-pointer transition-all"
                />
                <label htmlFor="remember" className="text-sm text-gray-600 cursor-pointer">
                  Remember me
                </label>
              </div>

              <button
                type="submit"
                disabled={!emailOrPhone.trim()}
                className="w-full bg-[#6C63FF] hover:bg-[#5a52d5] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 button-hover-pulse form-slide-in stagger-item"
                style={{animationDelay: "0.2s"}}
              >
                Get OTP
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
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
                  We sent an OTP to {emailOrPhone}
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

          {step === "email" && (
            <>
              <div className="relative my-8 stagger-item">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">Or continue with</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-3 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-3 hover:border-gray-400 hover:shadow-md stagger-item"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#4285F4" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#FBBC05" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </button>
            </>
          )}

          {/* Sign Up Link */}
          {step === "email" && (
            <p className="text-center mt-8 text-gray-600 text-sm stagger-item">
              Don't have an account?{" "}
              <Link to="/owner-signup" className="text-[#6C63FF] hover:underline font-semibold transition-all duration-300">
                Register as Partner
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
