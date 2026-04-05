import { useSaved } from "../context/SavedContext";
import SearchRoomCard from "../components/SearchRoomCard";
import AppNavbar from "../components/AppNavbar";
import { Link, useNavigate } from "react-router-dom";

export default function SavedRooms() {
  const { savedRooms, toggleSave } = useSaved();
  const navigate = useNavigate();

  const handleRemove = (roomId) => {
    const room = savedRooms.find(r => r.id === roomId);
    if (room) {
      toggleSave(room);
    }
  };

  const handleViewDetails = (roomId) => {
    navigate(`/room/${roomId}`);
  };

  return (
    <div className="min-h-screen bg-[#F6F8FB] page-enter">
      <AppNavbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header Section */}
        <div className="mb-8 animate-fade-in-up">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Saved Rooms</h2>
          <p className="text-gray-600 text-sm">
            You have {savedRooms.length} shortlisted {savedRooms.length === 1 ? 'property' : 'properties'} pending review
          </p>
        </div>

        {/* Controls */}
        <div className="flex justify-end gap-4 mb-6 animate-fade-in">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all duration-300">
            <span>↕️</span> Sort by
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all duration-300">
            <span>⚙️</span> Filter
          </button>
        </div>

        {savedRooms.length === 0 ? (
          <div className="text-center py-16 animate-fade-in">
            <div className="inline-block mb-4">
              <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center mb-4 mx-auto">
                <span className="text-4xl">❤️</span>
              </div>
            </div>
            <p className="text-gray-500 text-lg font-medium mb-2">No rooms saved yet</p>
            <p className="text-gray-500 text-sm mb-6">
              Start bookmarking rooms to keep track of your favorites.
            </p>
            <Link to="/search" className="inline-block bg-[#6C63FF] hover:bg-[#5a52d5] text-white px-6 py-2 rounded-lg font-medium transition-all duration-300">
              Explore Rooms
            </Link>
          </div>
        ) : (
          <>
            {/* Room Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {savedRooms.map((room) => (
                <div key={room.id} className="stagger-item card-hover bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  {/* Image Container */}
                  <div className="relative overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.title}
                      className="h-48 w-full object-cover transition-transform duration-500 hover:scale-110"
                    />

                    {/* Badge */}
                    <span className="absolute top-3 left-3 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                      ✓ AVAILABLE NOW
                    </span>

                    {/* Heart Icon */}
                    <button
                      onClick={() => handleRemove(room.id)}
                      className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110 active:scale-95"
                    >
                      ❤️
                    </button>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    {/* Title & Price */}
                    <div className="mb-3">
                      <h4 className="font-bold text-gray-900 text-sm line-clamp-2 mb-1">
                        {room.title}
                      </h4>
                      <p className="font-bold text-lg text-green-600">₹{room.price.toLocaleString()} <span className="text-xs text-gray-500 font-normal">/month</span></p>
                    </div>

                    {/* Location */}
                    <p className="text-xs text-gray-600 mb-3 flex items-center gap-1">
                      <span>📍</span> {room.location}
                    </p>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2 mb-4 text-xs text-gray-600">
                      <span className="bg-gray-100 px-2 py-1 rounded">🛏️ 2 beds</span>
                      <span className="bg-gray-100 px-2 py-1 rounded">🚿 2 bath</span>
                      <span className="bg-gray-100 px-2 py-1 rounded">📶 WiFi</span>
                    </div>

                    {/* Owner Info */}
                    <div className="flex items-center justify-between mb-4 pb-4 border-t">
                      <div className="flex items-center gap-2 mt-3">
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-700">
                          JK
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-900">Rajesh Kumar</p>
                          <p className="text-xs text-yellow-500">★ 4.8</p>
                        </div>
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleRemove(room.id)}
                        className="flex-1 border border-red-300 text-red-600 py-2 rounded-lg text-sm font-medium hover:bg-red-50 transition-all duration-300 hover:border-red-500"
                      >
                        Remove
                      </button>
                      <button
                        onClick={() => handleViewDetails(room.id)}
                        className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:shadow-lg active:scale-95"
                      >
                        View Details →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Discover More Section */}
            <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center animate-fade-in">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4 text-2xl mx-auto">
                ➕
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Discover More Rooms</h3>
              <p className="text-gray-600 text-sm mb-4">
                Continue browsing to find your perfect student accommodation
              </p>
              <Link to="/search" className="inline-block text-green-500 hover:text-green-600 font-medium transition-colors duration-300">
                Go to Search →
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
