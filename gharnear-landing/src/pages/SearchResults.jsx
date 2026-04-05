import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import rooms from "../data/rooms";
import SearchRoomCard from "../components/SearchRoomCard";
import FilterSidebar from "../components/FilterSidebar";
import { useSaved } from "../context/SavedContext";
import { useAuth } from "../context/useAuthHook";
import logo from "../assets/gharnear-logo.png";

export default function SearchResults() {
  const { savedRooms } = useSaved();
  const { user, logout } = useAuth();
  const [filterState, setFilterState] = useState({

    priceMin: 3000,
    priceMax: 20000,
    roomTypes: [],
    gender: null,
    distance: null,
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("recommended");
  const roomsPerPage = 6;

  // Filtering logic
  const filteredRooms = rooms.filter((room) => {
    const priceMatch = room.price >= filterState.priceMin && room.price <= filterState.priceMax;
    const typeMatch = filterState.roomTypes.length === 0 || filterState.roomTypes.includes(room.type);
    const genderMatch = !filterState.gender || room.gender === filterState.gender || room.gender === "Any";
    const distanceMatch = !filterState.distance || room.distance <= filterState.distance;
    return priceMatch && typeMatch && genderMatch && distanceMatch;
  });

  // Sorting logic
  let sortedRooms = [...filteredRooms];
  if (sortBy === "priceLow") {
    sortedRooms.sort((a, b) => a.price - b.price);
  } else if (sortBy === "priceHigh") {
    sortedRooms.sort((a, b) => b.price - a.price);
  }

  const totalPages = Math.ceil(sortedRooms.length / roomsPerPage);
  const startIdx = (currentPage - 1) * roomsPerPage;
  const displayedRooms = sortedRooms.slice(startIdx, startIdx + roomsPerPage);

  return (
    <div className="min-h-screen bg-[#F5F7FB]">
      {/* Navbar with Logo */}
      <nav className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img
              src={logo}
              alt="GharNear Logo"
              className="h-10 w-auto"
            />
          </Link>

          {/* Right Side - Buttons */}
          <div className="flex items-center gap-3">
            <button className="text-gray-700 hover:text-[#6C63FF] px-4 py-2 text-sm font-medium">
              List your property
            </button>
            <Link to="/saved" className="text-gray-700 hover:text-[#6C63FF] px-4 py-2 text-sm font-medium flex items-center gap-1">
              Saved Rooms
              {savedRooms.length > 0 && (
                <span className="bg-[#6C63FF] text-white text-xs px-2 py-0.5 rounded-full">
                  {savedRooms.length}
                </span>
              )}
            </Link>
            {!user ? (
              <Link to="/login" className="bg-[#6C63FF] hover:bg-[#5a52d5] text-white px-6 py-2 rounded-full text-sm font-medium shadow">
                Login
              </Link>
            ) : (
              <ProfileMenu user={user} onSignOut={() => { logout(); }} />
            )}
          </div>
        </div>
      </nav>


      {/* Search Bar Header */}
      <div className="bg-white border-b py-4 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between gap-4">
            {/* Left Side - Search Filters */}
            <div className="flex items-center gap-8 flex-1">
              <div className="flex items-center gap-2">
                <p className="text-xs font-semibold text-orange-600 uppercase">LOCATION</p>
                <p className="font-semibold text-gray-900">North Campus, Delhi</p>
              </div>
              <div className="flex items-center gap-2">
                <p className="text-xs font-semibold text-blue-600 uppercase">MOVE-IN</p>
                <p className="font-semibold text-gray-900">Immediately</p>
              </div>
              <div className="flex items-center gap-2">
                <p className="text-xs font-semibold text-purple-600 uppercase">BUDGET</p>
                <p className="font-semibold text-gray-900">₹{filterState.priceMin} - ₹{filterState.priceMax}</p>
              </div>
            </div>

            {/* Right Side - Search Button & Sort */}
            <div className="flex items-center gap-4">
              <button className="bg-[#6C63FF] hover:bg-[#5a52d5] text-white p-2 rounded-full">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setCurrentPage(1);
                }}
                className="text-sm text-gray-700 bg-transparent border-none focus:outline-none"
              >
                <option value="recommended">Sort by: Recommended</option>
                <option value="priceLow">Price: Low to High</option>
                <option value="priceHigh">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-6 p-6 max-w-7xl mx-auto">
        {/* Sidebar Filters */}
        <div className="w-48">
          <FilterSidebar filters={filterState} setFilters={setFilterState} />
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Results Header */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold">
              <span className="font-bold">{sortedRooms.length} Rooms</span> found in{" "}
              <span className="text-blue-600 font-bold">North Campus</span>
            </h2>
            <p className="text-sm text-gray-500">
              Showing {startIdx + 1}-{Math.min(startIdx + roomsPerPage, sortedRooms.length)} of{" "}
              {sortedRooms.length}
            </p>
          </div>

          {/* Room Cards Grid */}
          <div className="grid grid-cols-3 gap-5 mb-8">
            {displayedRooms.map((room) => (
              <SearchRoomCard key={room.id} room={room} />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center gap-2">
            <button className="px-3 py-2 text-gray-600">&lt;</button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i + 1}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-2 rounded ${
                  currentPage === i + 1
                    ? "bg-blue-600 text-white"
                    : "text-gray-600"
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button className="px-3 py-2 text-gray-600">...</button>
            <button className="px-3 py-2 text-gray-600">15</button>
            <button className="px-3 py-2 text-gray-600">&gt;</button>
          </div>
        </div>
      </div>
    </div>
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
