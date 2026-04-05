import { useState, useRef, useEffect } from "react";
import logo from "../assets/gharnear-logo.png";
import { useSaved } from "../context/SavedContext";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/useAuthHook";

export default function Navbar() {
  const { savedRooms } = useSaved();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSignOut = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src={logo}
            alt="GharNear Logo"
            className="h-10 w-auto"
          />
        </Link>

        {/* NAV LINKS */}
        <nav className="hidden md:flex gap-8 text-sm text-gray-500">
          <Link to="/how-it-works" className="hover:text-[#6C63FF] transition-colors">How it works</Link>
          <Link to="/owner-benefits" className="hover:text-[#6C63FF] transition-colors">For Owners</Link>
          <Link to="/help" className="hover:text-[#6C63FF] transition-colors">Help</Link>
        </nav>

        {/* CTA / Auth */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600">Saved: <span className="font-semibold text-[#6C63FF]">{savedRooms.length}</span></span>

          {/* Hide List Property when user is logged in */}
          {!user && (
            <Link to="/owner-benefits" className="bg-white border border-[#6C63FF] text-[#6C63FF] hover:bg-[#6C63FF] hover:text-white px-6 py-2 rounded-full text-sm font-medium transition-all duration-300">
              List Property
            </Link>
          )}

          {/* Auth area: show profile dropdown when logged in */}
          {!user ? (
            <Link to={`/login?from=${location.pathname}`} className="bg-[#6C63FF] hover:bg-[#5a52d5] text-white px-6 py-2 rounded-full text-sm font-medium shadow">
              Login / Signup
            </Link>
          ) : (
            <ProfileMenu user={user} onSignOut={handleSignOut} />
          )}
        </div>

      </div>
    </header>
  );
}

function ProfileMenu({ user, onSignOut }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((s) => !s)}
        className="flex items-center gap-3 bg-white px-4 py-2 rounded-full border"
      >
        <span className="text-sm font-medium text-gray-700">{user.name || "User"}</span>
        <svg className="w-4 h-4 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.06z" clipRule="evenodd" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-44 bg-white border rounded shadow z-50">
          <a href="/student-profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Profile</a>
          <button
            onClick={() => { onSignOut(); setOpen(false); }}
            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}
