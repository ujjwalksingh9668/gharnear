import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/useAuthHook";
import { useSaved } from "../context/SavedContext";
import logo from "../assets/gharnear-logo.png";

export default function AppNavbar() {
  const { user, logout } = useAuth();
  const { savedRooms } = useSaved();
  const location = useLocation();

  const handleLoginClick = () => {
    // Navigate to login with current location in state
    window.location.href = `/login?from=${location.pathname}`;
  };

  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src={logo}
            alt="GharNear Logo"
            className="h-10 w-auto"
          />
        </Link>

        {/* CENTER LINKS */}
        <div className="hidden md:flex items-center gap-6 text-sm text-gray-600">
          <Link to="/search" className="hover:text-[#6C63FF]">
            Search
          </Link>
          <Link to="/saved" className="hover:text-[#6C63FF] flex items-center gap-1">
            Saved Rooms
            {savedRooms.length > 0 && (
              <span className="bg-[#6C63FF] text-white text-xs px-2 py-0.5 rounded-full">
                {savedRooms.length}
              </span>
            )}
          </Link>
        </div>

        {/* RIGHT AUTH */}
        <div className="flex items-center gap-4">
          {!user ? (
            <button
              onClick={handleLoginClick}
              className="bg-[#6C63FF] text-white px-5 py-2 rounded-full text-sm"
            >
              Login / Signup
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium">{user.name}</span>
              <button
                onClick={logout}
                className="text-xs text-gray-500 hover:text-gray-800"
              >
                Logout
              </button>
            </div>
          )}
        </div>

      </div>
    </nav>
  );
}
