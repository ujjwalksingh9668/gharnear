import { Link } from "react-router-dom";
import logo from "../assets/gharnear-logo.png";
import propertyImage from "../assets/image.webp";

export default function OwnerBenefits() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <img src={logo} alt="GharNear Logo" className="h-10 w-auto" />
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/" className="text-sm text-gray-600 hover:text-[#6C63FF] transition-colors">
              Back Home
            </Link>
            <Link to="/owner-login" className="bg-[#6C63FF] hover:bg-[#5a52d5] text-white px-6 py-2 rounded-full text-sm font-medium transition-all duration-300">
              Login
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="py-20 px-6 form-left-slide">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div className="stagger-item">
              <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
                Rent to Students <br />
                <span className="text-[#6C63FF]">Without the Hassle</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                List your property for free and connect with verified student tenants. Manage everything from one simple dashboard.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/owner-login"
                  className="bg-[#6C63FF] hover:bg-[#5a52d5] text-white px-8 py-4 rounded-lg font-bold transition-all duration-300 text-center button-hover-pulse"
                >
                  Get Started Now
                </Link>
                <Link
                  to="/owner-signup"
                  className="border-2 border-[#6C63FF] text-[#6C63FF] hover:bg-[#6C63FF] hover:text-white px-8 py-4 rounded-lg font-bold transition-all duration-300 text-center"
                >
                  Create Account
                </Link>
              </div>
            </div>

            {/* Right Image */}
            <div className="stagger-item" style={{animationDelay: "0.1s"}}>
              <img 
                src={propertyImage} 
                alt="Property Listing" 
                className="w-full rounded-3xl object-cover shadow-2xl hover:shadow-2xl transition-all duration-500 form-right-slide hover:scale-105 hover:-rotate-1 float-animation"
              />
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center stagger-item hover:scale-110 transition-transform duration-300">
              <h3 className="text-4xl md:text-5xl font-extrabold text-[#6C63FF] mb-2 animate-bounce-soft">60k</h3>
              <p className="text-gray-600 font-medium">Active Rooms</p>
            </div>
            <div className="text-center stagger-item" style={{animationDelay: "0.05s"}} onMouseEnter={(e) => e.currentTarget.classList.add('hover:scale-110')} onMouseLeave={(e) => e.currentTarget.classList.remove('hover:scale-110')}>
              <h3 className="text-4xl md:text-5xl font-extrabold text-[#6C63FF] mb-2 animate-bounce-soft">1.2M</h3>
              <p className="text-gray-600 font-medium">Student Users</p>
            </div>
            <div className="text-center stagger-item" style={{animationDelay: "0.1s"}} onMouseEnter={(e) => e.currentTarget.classList.add('hover:scale-110')} onMouseLeave={(e) => e.currentTarget.classList.remove('hover:scale-110')}>
              <h3 className="text-4xl md:text-5xl font-extrabold text-[#6C63FF] mb-2 animate-bounce-soft">98%</h3>
              <p className="text-gray-600 font-medium">Success Rate</p>
            </div>
            <div className="text-center stagger-item" style={{animationDelay: "0.15s"}} onMouseEnter={(e) => e.currentTarget.classList.add('hover:scale-110')} onMouseLeave={(e) => e.currentTarget.classList.remove('hover:scale-110')}>
              <h3 className="text-4xl md:text-5xl font-extrabold text-[#6C63FF] mb-2 animate-bounce-soft">Zero</h3>
              <p className="text-gray-600 font-medium">Hidden Charges</p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY LIST WITH GHARNEAR */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-extrabold text-center mb-4 stagger-item">Why List with GharNear?</h2>
          <p className="text-lg text-gray-600 text-center mb-16 stagger-item">
            Listed on trusted platform dedicated for finding student properties
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 stagger-item group">
              <div className="w-16 h-16 bg-[#6C63FF]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#6C63FF] group-hover:scale-110 transition-all duration-300">
                <svg className="w-8 h-8 text-[#6C63FF] group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Verified Tenants</h3>
              <p className="text-gray-600">
                Connect with verified student tenants only. All profiles are checked and validated for authenticity.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 stagger-item" style={{animationDelay: "0.05s"}}>
              <div className="w-16 h-16 bg-[#6C63FF]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#6C63FF] group-hover:scale-110 transition-all duration-300">
                <svg className="w-8 h-8 text-[#6C63FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Fast Listing</h3>
              <p className="text-gray-600">
                Get your property live in minutes. Simple and intuitive listing process that takes less than 5 minutes.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 stagger-item" style={{animationDelay: "0.1s"}}>
              <div className="w-16 h-16 bg-[#6C63FF]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#6C63FF] group-hover:scale-110 transition-all duration-300">
                <svg className="w-8 h-8 text-[#6C63FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">100% Free</h3>
              <p className="text-gray-600">
                List your property completely free. No hidden charges, no commission fees. Keep all your rental income.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-extrabold text-center mb-16 stagger-item">How It Works</h2>

          <div className="space-y-8">
            {/* Step 1 */}
            <div className="flex items-center gap-8 stagger-item hover:translate-x-2 transition-transform duration-300 group">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-[#6C63FF] text-white font-bold text-xl shadow-lg group-hover:scale-125 group-hover:shadow-2xl group-hover:bg-[#5a52d5] transition-all duration-300">
                  1
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-[#6C63FF] transition-colors duration-300">Create Your Account</h3>
                <p className="text-gray-600">Sign up as a property owner or broker in just 2 minutes with basic information.</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-center gap-8 stagger-item" style={{animationDelay: "0.05s"}} >
              <div className="flex-shrink-0 hover:scale-125 hover:shadow-2xl transition-all duration-300 group">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-[#6C63FF] text-white font-bold text-xl shadow-lg group-hover:bg-[#5a52d5] transition-all duration-300">
                  2
                </div>
              </div>
              <div className="flex-1 group-hover:translate-x-2 transition-transform duration-300">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-[#6C63FF] transition-colors duration-300">Add Property Details</h3>
                <p className="text-gray-600">Add photos, location, amenities, and rental price. Our smart tools help optimize your listing.</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-center gap-8 stagger-item" style={{animationDelay: "0.1s"}}>
              <div className="flex-shrink-0 hover:scale-125 hover:shadow-2xl transition-all duration-300 group">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-[#6C63FF] text-white font-bold text-xl shadow-lg group-hover:bg-[#5a52d5] transition-all duration-300">
                  3
                </div>
              </div>
              <div className="flex-1 group-hover:translate-x-2 transition-transform duration-300">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-[#6C63FF] transition-colors duration-300">Connect with Tenants</h3>
                <p className="text-gray-600">Start receiving inquiries from verified student tenants looking for rooms in your area.</p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex items-center gap-8 stagger-item" style={{animationDelay: "0.15s"}}>
              <div className="flex-shrink-0 hover:scale-125 hover:shadow-2xl transition-all duration-300 group">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-[#6C63FF] text-white font-bold text-xl shadow-lg group-hover:bg-[#5a52d5] transition-all duration-300">
                  4
                </div>
              </div>
              <div className="flex-1 group-hover:translate-x-2 transition-transform duration-300">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-[#6C63FF] transition-colors duration-300">Manage & Earn</h3>
                <p className="text-gray-600">Use our dashboard to manage inquiries, tenant details, and maximize your rental income.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#6C63FF] to-[#5a52d5] rounded-3xl p-12 text-white text-center form-slide-in">
          <h2 className="text-4xl font-extrabold mb-6 stagger-item">
            Ready to maximize your rental income?
          </h2>
          <p className="text-xl text-indigo-100 mb-8 stagger-item">
            Join thousands of property owners and brokers earning with GharNear
          </p>
          <Link
            to="/owner-login"
            className="inline-block bg-white text-[#6C63FF] font-bold px-10 py-4 rounded-xl hover:bg-gray-100 transition-all duration-300 button-hover-pulse stagger-item"
          >
            Start Listing Now
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <img src={logo} alt="GharNear" className="h-8 w-auto mb-4 md:mb-0" />
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm">
            <p>&copy; 2024 GharNear. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
