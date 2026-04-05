import { useSaved } from "../context/SavedContext";
import { useAuth } from "../context/useAuthHook";
import { Link, useNavigate } from "react-router-dom";

export default function SearchRoomCard({ room }) {
  const { savedRooms, toggleSave } = useSaved();
  const { user } = useAuth();
  const navigate = useNavigate();
  const isSaved = savedRooms.some((r) => r.id === room.id);

  const handleViewDetails = () => {
    if (!user) {
      // send the user to login and return them to this room after successful login
      navigate(`/login?from=/room/${room.id}`);
    } else {
      navigate(`/room/${room.id}`);
    }
  };

  // Determine category badge color and text
  const getCategoryInfo = () => {
    if (room.gender === "Girls") return { label: "Girls Only", color: "bg-pink-100 text-pink-700" };
    if (room.gender === "Boys") return { label: "Boys Hostel", color: "bg-blue-100 text-blue-700" };
    return { label: "Co-ed", color: "bg-purple-100 text-purple-700" };
  };

  const categoryInfo = getCategoryInfo();

  return (
    <div className="stagger-item card-hover bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {/* Image Container */}
      <div className="relative overflow-hidden">
        <img
          src={room.image}
          alt={room.title}
          className="h-48 w-full object-cover transition-transform duration-500 hover:scale-110"
        />

        {/* Category Badge */}
        <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${categoryInfo.color}`}>
          {categoryInfo.label}
        </span>

        {/* Verified Badge */}
        <span className="absolute top-3 right-12 bg-white px-2 py-1 rounded-full text-xs font-semibold text-gray-700 flex items-center gap-1 animate-bounce">
          ✓ Verified
        </span>

        {/* Heart Icon */}
        <button
          onClick={() => toggleSave(room)}
          className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110 active:scale-95"
        >
          {isSaved ? "❤️" : "🤍"}
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h4 className="font-bold text-gray-900 text-sm line-clamp-2 mb-1">
          {room.title}
        </h4>

        {/* Price */}
        <p className="font-bold text-lg text-green-600 mb-2">₹{room.price.toLocaleString()}</p>

        {/* Location */}
        <p className="text-xs text-gray-600 mb-3 flex items-center gap-1">
          <span>📍</span> {room.location}
        </p>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-3 text-xs text-gray-600">
          <span className="flex items-center gap-1">💼 {room.type}</span>
          <span className="flex items-center gap-1">👥 {room.college}</span>
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <button className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-all duration-300 hover:border-[#6C63FF] hover:text-[#6C63FF]">
            Contact
          </button>
          <button
            onClick={handleViewDetails}
            className="flex-1 bg-[#6C63FF] hover:bg-[#5a52d5] text-white py-2 rounded-lg text-sm font-medium transition-all duration-300 text-center hover:shadow-lg active:scale-95"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
 